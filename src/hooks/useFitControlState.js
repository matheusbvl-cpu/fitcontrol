import { useState, useEffect } from 'react';
import {
  STORAGE_KEY,
  INITIAL_WORKOUTS,
  INITIAL_WEEK_SCHEDULE,
  INITIAL_RUNNING_PLAN,
  INITIAL_MEALS,
  INITIAL_SHOPPING_LIST,
  INITIAL_ABS_MOBILITY,
  INITIAL_BODY_PROFILE,
  INITIAL_BODY_LOGS
} from '../data/initialData';
import { applySmartAiRequest } from '../utils/aiEngine';

const resetChecklist = (prev) => ({
  ...prev,
  waterMl: 0,
  meals: prev.meals.map((m) => ({ ...m, feita: false })),
  workouts: Object.fromEntries(
    Object.entries(prev.workouts).map(([k, v]) => [
      k,
      { ...v, exercicios: v.exercicios.map((e) => ({ ...e, feito: false })) }
    ])
  ),
  absMobility: prev.absMobility.map((b) => ({
    ...b,
    itens: b.itens.map((it) => ({ ...it, feito: false }))
  }))
});

export function useFitControlState() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          bodyProfile: { ...INITIAL_BODY_PROFILE, ...(parsed.bodyProfile || {}) }
        };
      }
    } catch {}
    return {
      waterMl: 0,
      workouts: INITIAL_WORKOUTS,
      runningPlan: INITIAL_RUNNING_PLAN,
      meals: INITIAL_MEALS,
      shoppingList: INITIAL_SHOPPING_LIST,
      weekSchedule: INITIAL_WEEK_SCHEDULE,
      absMobility: INITIAL_ABS_MOBILITY,
      dietTargets: { kcal: 0, proteina: 0, carbo: 0, gordura: 0 },
      bodyProfile: INITIAL_BODY_PROFILE,
      bodyLogs: INITIAL_BODY_LOGS,
      bodyPhotos: [],
      aiHistory: [],
      lastResetDate: new Date().toISOString().split('T')[0]
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (state.lastResetDate && state.lastResetDate !== today) {
      setState((prev) => ({ ...resetChecklist(prev), lastResetDate: today }));
    }
  }, [state.lastResetDate]);

  const completeBodyOnboarding = (profileData) => {
    const pesoNum = Number(profileData.pesoKg || 0);
    const alturaNum = Number(profileData.alturaCm || 0);
    const idadeNum = Number(profileData.idade || 0);
    const today = new Date().toISOString().split('T')[0];

    setState((p) => {
      const nextProfile = {
        ...p.bodyProfile,
        ...profileData,
        pesoKg: pesoNum,
        alturaCm: alturaNum,
        idade: idadeNum,
        onboardingCompleted: true
      };

      const hasLogToday = (p.bodyLogs || []).some((b) => b.data === today);
      const nextLogs =
        pesoNum > 0 && !hasLogToday
          ? [{ id: `log-${Date.now()}`, data: today, peso: pesoNum, bf: Number(profileData.metaBf || 0) || '', cintura: '', quadril: '' }, ...(p.bodyLogs || [])]
          : p.bodyLogs || [];

      const { updatedState } = applySmartAiRequest(
        { ...p, bodyProfile: nextProfile, bodyLogs: nextLogs },
        'dieta',
        `objetivo ${profileData.objetivo || 'recomposicao'}`
      );

      return {
        ...updatedState,
        bodyProfile: nextProfile,
        bodyLogs: nextLogs
      };
    });
  };

  const addWater = (delta) => setState((p) => ({ ...p, waterMl: Math.max(0, p.waterMl + delta) }));
  const resetDay = () => setState(resetChecklist);

  const exportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitcontrol-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (jsonText) => {
    try {
      const parsed = JSON.parse(jsonText);
      if (parsed && parsed.workouts && parsed.meals) {
        setState({
          ...parsed,
          bodyProfile: { ...INITIAL_BODY_PROFILE, ...(parsed.bodyProfile || {}) }
        });
      }
    } catch {}
  };

  const toggleExercise = (ficha, id) =>
    setState((p) => ({
      ...p,
      workouts: {
        ...p.workouts,
        [ficha]: {
          ...p.workouts[ficha],
          exercicios: p.workouts[ficha].exercicios.map((ex) => (ex.id === id ? { ...ex, feito: !ex.feito } : ex))
        }
      }
    }));

  const updateExerciseLoad = (ficha, id, carga) =>
    setState((p) => ({
      ...p,
      workouts: {
        ...p.workouts,
        [ficha]: {
          ...p.workouts[ficha],
          exercicios: p.workouts[ficha].exercicios.map((ex) => (ex.id === id ? { ...ex, carga } : ex))
        }
      }
    }));

  const swapExercise = (ficha, exId, nome) =>
    setState((p) => ({
      ...p,
      workouts: {
        ...p.workouts,
        [ficha]: {
          ...p.workouts[ficha],
          exercicios: p.workouts[ficha].exercicios.map((ex) => (ex.id === exId ? { ...ex, nome, feito: false } : ex))
        }
      }
    }));

  const addExercise = (ficha, exercise) =>
    setState((p) => {
      const target = p.workouts?.[ficha] || { titulo: `Ficha ${ficha}`, exercicios: [] };
      return {
        ...p,
        workouts: {
          ...p.workouts,
          [ficha]: { ...target, exercicios: [...(target.exercicios || []), exercise] }
        }
      };
    });

  const toggleRun = (id) => setState((p) => ({ ...p, runningPlan: p.runningPlan.map((r) => (r.id === id ? { ...r, feito: !r.feito } : r)) }));
  const updateRunField = (id, field, value) => setState((p) => ({ ...p, runningPlan: p.runningPlan.map((r) => (r.id === id ? { ...r, [field]: value } : r)) }));
  const toggleMeal = (id) => setState((p) => ({ ...p, meals: p.meals.map((m) => (m.id === id ? { ...m, feita: !m.feita } : m)) }));

  const swapFood = (mealId, foodId, newFood) =>
    setState((p) => ({
      ...p,
      meals: p.meals.map((m) => {
        if (m.id !== mealId) return m;
        const alimentos = (m.alimentos || []).map((al) => (al.id === foodId ? { ...al, ...newFood } : al));
        return {
          ...m,
          alimentos,
          kcal: alimentos.reduce((acc, it) => acc + Number(it.kcal || 0), 0),
          proteina: Math.round(alimentos.reduce((acc, it) => acc + Number(it.p || 0), 0))
        };
      })
    }));

  const addFoodToMeal = (mealId, item) =>
    setState((p) => ({
      ...p,
      meals: p.meals.map((m) => {
        if (m.id !== mealId) return m;
        const alimentos = [...(m.alimentos || []), item];
        return {
          ...m,
          alimentos,
          kcal: alimentos.reduce((acc, it) => acc + Number(it.kcal || 0), 0),
          proteina: Math.round(alimentos.reduce((acc, it) => acc + Number(it.p || 0), 0))
        };
      })
    }));

  const toggleShoppingItem = (id) => setState((p) => ({ ...p, shoppingList: p.shoppingList.map((it) => (it.id === id ? { ...it, comprado: !it.comprado } : it)) }));
  const addShoppingItem = (item) => setState((p) => ({ ...p, shoppingList: [item, ...p.shoppingList] }));
  const clearBoughtShopping = () => setState((p) => ({ ...p, shoppingList: p.shoppingList.filter((it) => !it.comprado) }));

  const saveBodyLog = (entry) =>
    setState((p) => {
      const exists = p.bodyLogs.some((b) => b.id === entry.id);
      return { ...p, bodyLogs: exists ? p.bodyLogs.map((b) => (b.id === entry.id ? entry : b)) : [entry, ...p.bodyLogs] };
    });

  const deleteBodyLog = (id) => setState((p) => ({ ...p, bodyLogs: p.bodyLogs.filter((b) => b.id !== id) }));
  const addBodyPhoto = (photo) => setState((p) => ({ ...p, bodyPhotos: [photo, ...(p.bodyPhotos || [])] }));
  const deleteBodyPhoto = (id) => setState((p) => ({ ...p, bodyPhotos: (p.bodyPhotos || []).filter((ph) => ph.id !== id) }));

  const runAiRequest = (tipo, texto) => {
    let resumoMsg = 'Alteração aplicada com sucesso!';
    setState((prev) => {
      const { updatedState, resumo } = applySmartAiRequest(prev, tipo, texto);
      resumoMsg = resumo;
      return {
        ...updatedState,
        aiHistory: [{ id: `ai-${Date.now()}`, data: new Date().toISOString().split('T')[0], tipo, texto }, ...(prev.aiHistory || []).slice(0, 14)]
      };
    });
    return resumoMsg;
  };

  return {
    state, addWater, resetDay, exportBackup, importBackup, completeBodyOnboarding,
    toggleExercise, updateExerciseLoad, swapExercise, addExercise,
    toggleRun, updateRunField, toggleMeal, swapFood, addFoodToMeal,
    toggleShoppingItem, addShoppingItem, clearBoughtShopping,
    saveBodyLog, deleteBodyLog, addBodyPhoto, deleteBodyPhoto, runAiRequest
  };
}

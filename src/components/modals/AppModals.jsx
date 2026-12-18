import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowLeftRight, X } from 'lucide-react';
import { AI_EXERCISE_SUBS } from '../../data/initialData';
import { getSmartFoodSubs } from '../../utils/aiEngine';

export default function AppModals({
  demoExercise, onCloseDemo,
  exerciseSwap, onCloseExerciseSwap, onApplyExerciseSwap,
  foodSwap, onCloseFoodSwap, onApplyFoodSwap,
  aiRequest, onCloseAiRequest, onRunAiRequest, aiHistory,
  meals = [],
  bodyOnboardingOpen = false, bodyProfile, onCompleteBodyOnboarding
}) {
  const [customText, setCustomText] = useState('');
  const [aiText, setAiText] = useState('');
  const [aiResult, setAiResult] = useState('');

  const [profileForm, setProfileForm] = useState({
    sexo: 'M',
    pesoKg: '',
    alturaCm: '',
    idade: '',
    nivelAtividade: 'moderado',
    objetivo: 'recomposicao',
    metaPeso: '',
    metaBf: ''
  });

  useEffect(() => {
    setCustomText('');
  }, [exerciseSwap, foodSwap]);

  useEffect(() => {
    setAiText('');
    setAiResult('');
  }, [aiRequest]);

  useEffect(() => {
    if (bodyOnboardingOpen && bodyProfile) {
      setProfileForm({
        sexo: bodyProfile.sexo || 'M',
        pesoKg: bodyProfile.pesoKg || '',
        alturaCm: bodyProfile.alturaCm || '',
        idade: bodyProfile.idade || '',
        nivelAtividade: bodyProfile.nivelAtividade || 'moderado',
        objetivo: bodyProfile.objetivo || 'recomposicao',
        metaPeso: bodyProfile.metaPeso || '',
        metaBf: bodyProfile.metaBf || ''
      });
    }
  }, [bodyOnboardingOpen, bodyProfile]);

  const smartFoodSubs = foodSwap ? getSmartFoodSubs(foodSwap.food, meals, aiHistory) : [];

  const handleOnboardingSubmit = (e) => {
    e.preventDefault();
    if (!profileForm.pesoKg || !profileForm.alturaCm || !profileForm.idade) return;
    onCompleteBodyOnboarding?.(profileForm);
  };

  return (
    <>
      {bodyOnboardingOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleOnboardingSubmit} className="bg-zinc-900 border border-orange-500/40 rounded-2xl max-w-md w-full p-6 space-y-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-orange-400 uppercase tracking-wide">
                <Sparkles className="w-3.5 h-3.5" /> Pré-cadastro obrigatório
              </span>
              <h2 className="text-xl font-bold text-white mt-1">Seus dados corporais</h2>
              <p className="text-xs text-zinc-400 mt-1">
                A IA usa esses dados para calcular suas calorias, macros, pace de corrida e volume de treino.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Sexo biológico</label>
                <select value={profileForm.sexo} onChange={(e) => setProfileForm((p) => ({ ...p, sexo: e.target.value }))} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white">
                  <option value="M">Masculino</option>
                  <option value="F">Feminino</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Idade *</label>
                <input type="number" min="12" max="100" required value={profileForm.idade} onChange={(e) => setProfileForm((p) => ({ ...p, idade: e.target.value }))} placeholder="Ex: 30" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white" />
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Peso atual (kg) *</label>
                <input type="number" step="0.1" min="35" max="250" required value={profileForm.pesoKg} onChange={(e) => setProfileForm((p) => ({ ...p, pesoKg: e.target.value }))} placeholder="Ex: 82" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white" />
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Altura (cm) *</label>
                <input type="number" min="120" max="230" required value={profileForm.alturaCm} onChange={(e) => setProfileForm((p) => ({ ...p, alturaCm: e.target.value }))} placeholder="Ex: 178" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white" />
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Nível de atividade</label>
                <select value={profileForm.nivelAtividade} onChange={(e) => setProfileForm((p) => ({ ...p, nivelAtividade: e.target.value }))} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white">
                  <option value="sedentario">Sedentário</option>
                  <option value="leve">Leve (1-2x/sem)</option>
                  <option value="moderado">Moderado (3-4x/sem)</option>
                  <option value="intenso">Intenso (5-6x/sem)</option>
                  <option value="atleta">Atleta / Alto volume</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Objetivo principal</label>
                <select value={profileForm.objetivo} onChange={(e) => setProfileForm((p) => ({ ...p, objetivo: e.target.value }))} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white">
                  <option value="cutting">Secar / Emagrecer</option>
                  <option value="recomposicao">Recomposição corporal</option>
                  <option value="bulking">Ganhar massa</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Meta de peso (kg)</label>
                <input type="number" step="0.1" value={profileForm.metaPeso} onChange={(e) => setProfileForm((p) => ({ ...p, metaPeso: e.target.value }))} placeholder="Opcional" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white" />
              </div>
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1">Meta de BF (%)</label>
                <input type="number" step="0.5" value={profileForm.metaBf} onChange={(e) => setProfileForm((p) => ({ ...p, metaBf: e.target.value }))} placeholder="Opcional" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white" />
              </div>
            </div>

            <button type="submit" className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-bold">
              Salvar e liberar FitControl
            </button>
          </form>
        </div>
      )}

      {demoExercise && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-sm w-full p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div><h3 className="font-bold text-white text-sm">{demoExercise.nome}</h3><p className="text-xs text-zinc-400">{demoExercise.musculo} • {demoExercise.series}</p></div>
              <button onClick={onCloseDemo} className="text-zinc-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={onCloseDemo} className="px-3 py-2 rounded-xl bg-zinc-800 text-xs text-zinc-300 font-semibold">Fechar</button>
              <a href={demoExercise.url} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-semibold">Abrir guia</a>
            </div>
          </div>
        </div>
      )}

      {exerciseSwap && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div><h3 className="font-bold text-white flex items-center gap-2 text-sm"><Sparkles className="w-4 h-4 text-orange-400" /> Trocar Exercício</h3><p className="text-xs text-zinc-400">{exerciseSwap.ex.nome}</p></div>
              <button onClick={onCloseExerciseSwap} className="text-zinc-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-2">
              {(AI_EXERCISE_SUBS[exerciseSwap.ex.musculo] || ['Variante na máquina', 'Variante com halteres']).map((sug) => (
                <button key={sug} onClick={() => { onApplyExerciseSwap(exerciseSwap.ficha, exerciseSwap.ex.id, sug); setCustomText(''); }} className="w-full flex items-center justify-between p-3 rounded-xl bg-zinc-950/70 border border-zinc-800 text-xs font-semibold text-white">
                  {sug} <ArrowLeftRight className="w-4 h-4 text-orange-400" />
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); if (!customText.trim()) return; onApplyExerciseSwap(exerciseSwap.ficha, exerciseSwap.ex.id, customText.trim()); setCustomText(''); }} className="flex gap-2">
              <input type="text" value={customText} onChange={(e) => setCustomText(e.target.value)} placeholder="Outro exercício..." className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white" />
              <button type="submit" className="px-3 py-2 rounded-xl bg-orange-500 text-white text-xs font-semibold">Trocar</button>
            </form>
          </div>
        </div>
      )}

      {foodSwap && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div><h3 className="font-bold text-white flex items-center gap-2 text-sm"><Sparkles className="w-4 h-4 text-orange-400" /> Trocar Alimento</h3><p className="text-xs text-zinc-400">{foodSwap.mealName}: {foodSwap.food.nome}</p></div>
              <button onClick={onCloseFoodSwap} className="text-zinc-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-2">
              {smartFoodSubs.map((sug) => (
                <button key={sug.nome} onClick={() => { onApplyFoodSwap(foodSwap.mealId, foodSwap.food.id, sug); setCustomText(''); }} className="w-full flex items-center justify-between p-3 rounded-xl bg-zinc-950/70 border border-zinc-800 text-left">
                  <div>
                    <p className="text-xs font-semibold text-white">{sug.nome}</p>
                    <p className="text-[11px] text-zinc-400">{sug.kcal} kcal • P: {sug.p}g • C: {sug.c}g • G: {sug.g}g</p>
                  </div>
                  <ArrowLeftRight className="w-4 h-4 text-orange-400" />
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); if (!customText.trim()) return; onApplyFoodSwap(foodSwap.mealId, foodSwap.food.id, { ...foodSwap.food, nome: customText.trim() }); setCustomText(''); }} className="flex gap-2">
              <input type="text" value={customText} onChange={(e) => setCustomText(e.target.value)} placeholder="Outra substituição..." className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white" />
              <button type="submit" className="px-3 py-2 rounded-xl bg-orange-500 text-white text-xs font-semibold">Aplicar</button>
            </form>
          </div>
        </div>
      )}

      {aiRequest && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-bold text-white flex items-center gap-2 text-sm"><Sparkles className="w-4 h-4 text-orange-400" /> {aiRequest.titulo}</h3>
              <button onClick={() => { setAiResult(''); setAiText(''); onCloseAiRequest(); }} className="text-zinc-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>
            {aiResult ? (
              <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4 text-center space-y-2">
                <p className="text-sm font-bold text-emerald-400">Alteração aplicada!</p>
                <p className="text-xs text-zinc-300">{aiResult}</p>
                <button onClick={() => { setAiResult(''); setAiText(''); onCloseAiRequest(); }} className="px-4 py-1.5 rounded-xl bg-emerald-500 text-white text-xs font-semibold">Fechar</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (!aiText.trim()) return; setAiResult(onRunAiRequest(aiRequest.tipo, aiText.trim())); }} className="space-y-3">
                <textarea rows={4} required value={aiText} onChange={(e) => setAiText(e.target.value)} placeholder={aiRequest.placeholder} className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-white resize-none" />
                {(aiHistory || []).slice(0, 3).map((h) => (
                  <div key={h.id} className="text-[11px] text-zinc-400 bg-zinc-950/60 rounded-lg px-2.5 py-1.5"><span className="text-orange-400 uppercase font-semibold">{h.tipo}</span> • {h.texto}</div>
                ))}
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={onCloseAiRequest} className="px-3 py-2 rounded-xl bg-zinc-800 text-xs text-zinc-300 font-semibold">Cancelar</button>
                  <button type="submit" className="px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-semibold">Enviar para IA</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

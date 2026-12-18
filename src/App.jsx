import React, { useState, useEffect } from 'react';
import { Dumbbell, Footprints, Utensils, User, Home } from 'lucide-react';
import { useFitControlState } from './hooks/useFitControlState';
import HojeTab from './components/tabs/HojeTab';
import TreinoTab from './components/tabs/TreinoTab';
import CorridaTab from './components/tabs/CorridaTab';
import DietaTab from './components/tabs/DietaTab';
import CorpoTab from './components/tabs/CorpoTab';
import AppModals from './components/modals/AppModals';

const NAV_ITEMS = [
  { id: 'hoje', label: 'Hoje', icon: Home },
  { id: 'treino', label: 'Treino', icon: Dumbbell },
  { id: 'corrida', label: 'Corrida', icon: Footprints },
  { id: 'dieta', label: 'Dieta', icon: Utensils },
  { id: 'corpo', label: 'Corpo', icon: User }
];

const AI_PROMPTS = {
  treino: { tipo: 'treino', titulo: 'Gerar novo treino', placeholder: 'Ex: Quero focar mais em ombros e costas, treinando 4x por semana...' },
  corrida: { tipo: 'corrida', titulo: 'Gerar novo treino', placeholder: 'Ex: Quero adaptar a planilha para 3 corridas na semana focando em baixar o pace...' },
  dieta: { tipo: 'dieta', titulo: 'Gerar nova dieta', placeholder: 'Ex: Quero 16/8, sem lactose, baixo custo ou encaixe pós-pizza...' }
};

export default function App() {
  const fit = useFitControlState();
  const [activeTab, setActiveTab] = useState('hoje');
  const [selectedWorkout, setSelectedWorkout] = useState('A');
  const [selectedRunWeek, setSelectedRunWeek] = useState(1);
  const [restSeconds, setRestSeconds] = useState(0);
  const [restRunning, setRestRunning] = useState(false);

  const [demoExercise, setDemoExercise] = useState(null);
  const [exerciseSwap, setExerciseSwap] = useState(null);
  const [foodSwap, setFoodSwap] = useState(null);
  const [aiRequest, setAiRequest] = useState(null);

  const needsOnboarding = !fit.state?.bodyProfile?.onboardingCompleted;

  useEffect(() => {
    if (!restRunning) return undefined;
    if (restSeconds <= 0) {
      setRestRunning(false);
      navigator.vibrate?.([150, 80, 150]);
      return undefined;
    }
    const t = setTimeout(() => setRestSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [restRunning, restSeconds]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-24">
      <header className="sticky top-0 z-30 bg-zinc-950/90 backdrop-blur border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center font-bold text-white text-sm">FC</div>
            <div>
              <h1 className="font-bold text-sm text-white leading-tight">FitControl</h1>
              <p className="text-[11px] text-zinc-400">Controle seus hábitos</p>
            </div>
          </div>
          <nav className="hidden sm:flex items-center gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setActiveTab(id)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold ${activeTab === id ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'}`}>
                <Icon className="w-4 h-4" /> {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {activeTab === 'hoje' && <HojeTab state={fit.state} onAddWater={fit.addWater} onResetDay={fit.resetDay} onExportBackup={fit.exportBackup} onImportBackup={fit.importBackup} onSelectWorkout={setSelectedWorkout} onOpenTab={setActiveTab} />}
        {activeTab === 'treino' && <TreinoTab state={fit.state} selectedWorkout={selectedWorkout} onSelectWorkout={setSelectedWorkout} restSeconds={restSeconds} restRunning={restRunning} onStartRest={(s) => { setRestSeconds(s); setRestRunning(true); }} onResetRest={() => { setRestRunning(false); setRestSeconds(0); }} onOpenAi={() => setAiRequest(AI_PROMPTS.treino)} onToggleExercise={fit.toggleExercise} onUpdateLoad={fit.updateExerciseLoad} onAddExercise={fit.addExercise} onOpenExerciseSwap={(ficha, ex) => setExerciseSwap({ ficha, ex })} onOpenDemo={setDemoExercise} />}
        {activeTab === 'corrida' && <CorridaTab state={fit.state} selectedRunWeek={selectedRunWeek} onSelectWeek={setSelectedRunWeek} onOpenAi={() => setAiRequest(AI_PROMPTS.corrida)} onToggleRun={fit.toggleRun} onUpdateRunField={fit.updateRunField} />}
        {activeTab === 'dieta' && <DietaTab state={fit.state} onOpenAi={() => setAiRequest(AI_PROMPTS.dieta)} onToggleMeal={fit.toggleMeal} onOpenFoodSwap={(mealId, mealName, food) => setFoodSwap({ mealId, mealName, food })} onAddFood={fit.addFoodToMeal} onToggleShopping={fit.toggleShoppingItem} onAddShopping={fit.addShoppingItem} onClearBoughtShopping={fit.clearBoughtShopping} />}
        {activeTab === 'corpo' && <CorpoTab state={fit.state} onSaveBodyLog={fit.saveBodyLog} onDeleteBodyLog={fit.deleteBodyLog} onAddPhoto={fit.addBodyPhoto} onDeletePhoto={fit.deleteBodyPhoto} />}
      </main>

      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-zinc-950/95 backdrop-blur border-t border-zinc-800">
        <div className="grid grid-cols-5">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveTab(id)} className={`flex flex-col items-center justify-center py-2.5 gap-1 text-[10px] font-semibold ${activeTab === id ? 'text-orange-400' : 'text-zinc-500'}`}>
              <Icon className="w-5 h-5" /> {label}
            </button>
          ))}
        </div>
      </nav>

      <AppModals
        demoExercise={demoExercise} onCloseDemo={() => setDemoExercise(null)}
        exerciseSwap={exerciseSwap} onCloseExerciseSwap={() => setExerciseSwap(null)} onApplyExerciseSwap={fit.swapExercise}
        foodSwap={foodSwap} onCloseFoodSwap={() => setFoodSwap(null)} onApplyFoodSwap={fit.swapFood}
        aiRequest={aiRequest} onCloseAiRequest={() => setAiRequest(null)} onRunAiRequest={fit.runAiRequest} aiHistory={fit.state.aiHistory}
        meals={fit.state.meals}
        bodyOnboardingOpen={needsOnboarding}
        bodyProfile={fit.state.bodyProfile}
        onCompleteBodyOnboarding={fit.completeBodyOnboarding}
      />
    </div>
  );
}

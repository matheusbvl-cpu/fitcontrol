import React, { useRef } from 'react';
import { Droplets, RotateCcw, Download, Upload } from 'lucide-react';
import { calcNavyBf } from '../../utils/bodyCalc';

export default function HojeTab({ state, onAddWater, onResetDay, onExportBackup, onImportBackup, onSelectWorkout, onOpenTab }) {
  const backupInputRef = useRef(null);
  const kcalFeita = state.meals.filter((m) => m.feita).reduce((acc, m) => acc + Number(m.kcal || 0), 0);
  const protFeita = state.meals.filter((m) => m.feita).reduce((acc, m) => acc + Number(m.proteina || 0), 0);
  const kcalTarget = state.dietTargets?.kcal || 0;
  const protTarget = state.dietTargets?.proteina || 0;
  const totalRuns = state.runningPlan.length;
  const doneRuns = state.runningPlan.filter((r) => r.feito).length;
  const weekDaysPt = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const todaySchedule = state.weekSchedule.find((d) => d.dia === weekDaysPt[new Date().getDay()]) || state.weekSchedule[0];
  const latestBody = state.bodyLogs[0] || {};
  const latestBf = calcNavyBf(state.bodyProfile, latestBody);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Resumo de Hoje</h2>
        <p className="text-sm text-zinc-400">Controle diário de água, refeições, musculação e corrida.</p>
      </div>

      {todaySchedule && (
        <div className="bg-gradient-to-r from-orange-500/15 via-zinc-900 to-emerald-500/10 border border-orange-500/30 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wide text-orange-400">Hoje • {todaySchedule.dia}</span>
            <h3 className="text-lg font-bold text-white mt-0.5">{todaySchedule.treino ? `${todaySchedule.treino} — ${todaySchedule.foco}` : 'Nenhum treino definido ainda'}</h3>
            <p className="text-xs text-emerald-400 mt-0.5">{todaySchedule.cardio || 'Use os botões de IA nas abas Treino, Corrida e Dieta para gerar seu plano.'}</p>
          </div>
          <div className="flex gap-2">
            {todaySchedule.ficha !== '-' && (
              <button onClick={() => { onSelectWorkout(todaySchedule.ficha); onOpenTab('treino'); }} className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold">
                Ir para Ficha {todaySchedule.ficha}
              </button>
            )}
            <button onClick={() => onOpenTab('treino')} className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-orange-300 text-xs font-semibold">
              Ir para Treino
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <p className="text-xs text-zinc-400">Calorias hoje</p>
          <p className="text-xl font-bold text-white mt-1">{kcalFeita} <span className="text-xs font-normal text-zinc-500">/ {kcalTarget || '—'}</span></p>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${kcalTarget ? Math.min(100, Math.round((kcalFeita / kcalTarget) * 100)) : 0}%` }} />
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <p className="text-xs text-zinc-400">Proteína</p>
          <p className="text-xl font-bold text-emerald-400 mt-1">{protFeita}g <span className="text-xs font-normal text-zinc-500">/ {protTarget ? `${protTarget}g` : '—'}</span></p>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${protTarget ? Math.min(100, Math.round((protFeita / protTarget) * 100)) : 0}%` }} />
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <p className="text-xs text-zinc-400">Plano de Corrida</p>
          <p className="text-xl font-bold text-sky-400 mt-1">{doneRuns} <span className="text-xs font-normal text-zinc-500">/ {totalRuns || '—'}</span></p>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-sky-500 rounded-full" style={{ width: `${totalRuns ? Math.round((doneRuns / totalRuns) * 100) : 0}%` }} />
          </div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
          <p className="text-xs text-zinc-400">Peso / Body Fat</p>
          <p className="text-xl font-bold text-orange-400 mt-1">{latestBody.peso ? `${latestBody.peso} kg` : '—'}</p>
          <p className="text-[11px] text-sky-400 mt-1">BF est.: {latestBf ? `${latestBf}%` : '—'} • Meta: {state.bodyProfile.metaPeso ? `${state.bodyProfile.metaPeso} kg` : '—'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5"><Droplets className="w-4 h-4 text-blue-400" /> Água (meta: 3.000 ml)</span>
            <span className="text-sm font-bold text-blue-400">{state.waterMl} ml</span>
          </div>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: `${Math.min(100, Math.round((state.waterMl / 3000) * 100))}%` }} />
          </div>
          <div className="flex gap-2">
            <button onClick={() => onAddWater(-250)} className="flex-1 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300">-250 ml</button>
            <button onClick={() => onAddWater(250)} className="flex-1 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-xs font-semibold text-blue-300">+250 ml</button>
            <button onClick={() => onAddWater(500)} className="flex-1 py-2 rounded-xl bg-blue-500 hover:bg-blue-400 text-xs font-semibold text-white">+500 ml</button>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
          <span className="text-xs font-semibold text-zinc-400 block">Ações Rápidas & Backup</span>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={onResetDay} className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200">
              <RotateCcw className="w-4 h-4 text-orange-400" /> Resetar dia
            </button>
            <button onClick={onExportBackup} className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200">
              <Download className="w-4 h-4 text-emerald-400" /> Exportar
            </button>
            <button onClick={() => backupInputRef.current?.click()} className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200">
              <Upload className="w-4 h-4 text-sky-400" /> Importar
            </button>
            <input
              ref={backupInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => onImportBackup(String(ev.target?.result || ''));
                reader.readAsText(file);
                e.target.value = '';
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

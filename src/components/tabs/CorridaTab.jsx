import React, { useState } from 'react';
import { CheckCircle2, Circle, Sparkles } from 'lucide-react';
import { PACE_TABLE } from '../../data/initialData';

export default function CorridaTab({ state, selectedRunWeek, onSelectWeek, onOpenAi, onToggleRun, onUpdateRunField }) {
  const [showPaceTable, setShowPaceTable] = useState(false);
  const [showStravaImport, setShowStravaImport] = useState(false);
  const [stravaMsg, setStravaMsg] = useState('');

  const availableWeeks = Array.from(
    new Set((state.runningPlan || []).map((r) => Number(r.semana)).filter((n) => !Number.isNaN(n)))
  ).sort((a, b) => a - b);

  const activeWeek = availableWeeks.includes(selectedRunWeek)
    ? selectedRunWeek
    : availableWeeks[0] || 1;

  const weekRuns = state.runningPlan.filter((r) => r.semana === activeWeek);
  const weekKmTotal = weekRuns.reduce((acc, r) => acc + Number(r.distancia || 0), 0);
  const weekKmDone = weekRuns.filter((r) => r.feito).reduce((acc, r) => acc + Number(r.distancia || 0), 0);

  const handleStravaFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = String(ev.target?.result || '');
      const name = file.name.toLowerCase();
      setStravaMsg(name.endsWith('.csv') || name.endsWith('.gpx') ? `Arquivo "${file.name}" importado (${Math.max(1, content.split('\n').length)} linhas).` : 'Use um arquivo .GPX ou .CSV exportado do Strava.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-white">Plano de Corrida</h2>
          <p className="text-sm text-zinc-400">Evolução semanal para 5 km ou 10 km.</p>
        </div>
        <button onClick={onOpenAi} className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold">
          <Sparkles className="w-4 h-4" /> Gerar novo treino
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => setShowPaceTable((v) => !v)} className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-200">Tabela de Ritmos</button>
        <button onClick={() => setShowStravaImport((v) => !v)} className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold text-orange-300">Importar Strava (.GPX / .CSV)</button>
      </div>

      {showPaceTable && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {PACE_TABLE.map((row) => (
            <div key={row.rit} className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-3">
              <p className="text-xs font-semibold text-emerald-400">{row.rit}</p>
              <p className="text-sm font-bold text-white mt-0.5">{row.pace}</p>
              <p className="text-[11px] text-zinc-400">Esteira: {row.vel}</p>
            </div>
          ))}
        </div>
      )}

      {showStravaImport && (
        <div className="bg-zinc-900 border border-orange-500/30 rounded-2xl p-4 space-y-2">
          <input type="file" accept=".gpx,.csv" onChange={handleStravaFileImport} className="text-xs text-zinc-300" />
          {stravaMsg && <p className="text-xs text-emerald-400">{stravaMsg}</p>}
        </div>
      )}

      {availableWeeks.length > 0 && (
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {availableWeeks.map((w) => (
            <button
              key={w}
              onClick={() => onSelectWeek(w)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 ${
                activeWeek === w ? 'bg-emerald-500 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
              }`}
            >
              Sem. {w}
            </button>
          ))}
        </div>
      )}

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-bold text-white">
          <span className="text-emerald-400">{weekKmDone.toFixed(1)} km</span> concluídos de {weekKmTotal.toFixed(1)} km
        </p>
        <div className="w-full sm:w-48 h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${weekKmTotal ? Math.min(100, Math.round((weekKmDone / weekKmTotal) * 100)) : 0}%` }} />
        </div>
      </div>

      {weekRuns.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center text-xs text-zinc-500">Nenhuma corrida planejada. Clique em <strong className="text-orange-400">Gerar novo treino</strong>.</div>
      ) : (
        <div className="space-y-2">
          {weekRuns.map((run) => (
            <div key={run.id} className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border ${run.feito ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-zinc-900 border-zinc-800'}`}>
              <div className="flex items-start gap-3">
                <button onClick={() => onToggleRun(run.id)} className="mt-0.5">{run.feito ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Circle className="w-5 h-5 text-zinc-500" />}</button>
                <div>
                  <p className="text-sm font-bold text-white">{run.dia} — {run.tipo}</p>
                  <p className="text-xs text-zinc-400">Meta: {run.distancia} km • Pace alvo: {run.metaPace}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 pl-8 sm:pl-0">
                <input type="text" value={run.tempoReal} onChange={(e) => onUpdateRunField(run.id, 'tempoReal', e.target.value)} placeholder="Tempo" className="w-32 bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white" />
                <input type="text" value={run.paceReal} onChange={(e) => onUpdateRunField(run.id, 'paceReal', e.target.value)} placeholder="Pace" className="w-20 bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { CheckCircle2, Circle, Timer, PlayCircle, Sparkles, X, Plus } from 'lucide-react';
import { generateContextualExercise } from '../../utils/aiEngine';

const EMPTY_EXERCISE = {
  nome: '',
  series: '3x10-12',
  descanso: '60s',
  musculo: 'Peitoral',
  carga: ''
};

export default function TreinoTab({
  state, selectedWorkout, onSelectWorkout, restSeconds, restRunning,
  onStartRest, onResetRest, onOpenAi, onToggleExercise, onUpdateLoad,
  onAddExercise, onOpenExerciseSwap, onOpenDemo
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState(EMPTY_EXERCISE);

  const fichas = Object.keys(state.workouts || {});
  const activeKey = state.workouts?.[selectedWorkout] ? selectedWorkout : fichas[0] || 'A';
  const current = state.workouts?.[activeKey] || { titulo: `Ficha ${activeKey}`, exercicios: [] };

  const handleGenerateExercise = () => {
    const suggestion = generateContextualExercise(current, state.aiHistory);
    setForm(suggestion);
    setShowAddForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nome = form.nome.trim();
    if (!nome) return;

    onAddExercise?.(activeKey, {
      id: `ex-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      nome,
      series: form.series.trim() || '3x10-12',
      descanso: form.descanso.trim() || '60s',
      musculo: form.musculo.trim() || 'Geral',
      carga: form.carga.trim(),
      feito: false,
      url: `https://www.hipertrofia.org/blog/?s=${encodeURIComponent(nome)}`
    });

    setForm(EMPTY_EXERCISE);
    setShowAddForm(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-white">Treino de Musculação</h2>
          <p className="text-sm text-zinc-400">
            Fichas {fichas.length > 0 ? fichas.join(', ') : 'A, B e C'} com registro de carga e descanso.
          </p>
        </div>
        <button
          onClick={onOpenAi}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold"
        >
          <Sparkles className="w-4 h-4" /> Gerar novo treino
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {fichas.map((f) => {
            const dias = (state.weekSchedule || [])
              .filter((d) => d.ficha === f)
              .map((d) => d.dia.slice(0, 3));
            return (
              <button
                key={f}
                onClick={() => onSelectWorkout(f)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold flex flex-col items-center leading-tight shrink-0 ${
                  activeKey === f
                    ? 'bg-orange-500 text-white'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <span>Ficha {f}</span>
                {dias.length > 0 && (
                  <span
                    className={`text-[10px] font-normal mt-0.5 ${
                      activeKey === f ? 'text-orange-100' : 'text-zinc-500'
                    }`}
                  >
                    {dias.join(' • ')}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-3 py-2 rounded-xl">
          <Timer className={`w-4 h-4 ${restRunning ? 'text-orange-400 animate-pulse' : 'text-zinc-400'}`} />
          <span className="text-xs font-bold text-white min-w-[38px]">
            {restSeconds > 0 ? `${restSeconds}s` : 'Desc.'}
          </span>
          {[45, 60, 75, 90].map((s) => (
            <button
              key={s}
              onClick={() => onStartRest(s)}
              className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-orange-500 text-[11px] font-semibold text-zinc-200 hover:text-white"
            >
              {s}s
            </button>
          ))}
          {restSeconds > 0 && (
            <button onClick={onResetRest} className="p-1 text-zinc-400 hover:text-red-400" title="Zerar">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-bold text-white">{current.titulo}</h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleGenerateExercise}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-orange-500/40 text-xs font-semibold text-orange-300"
            >
              <Sparkles className="w-3.5 h-3.5" /> Gerar novo exercício
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-semibold text-zinc-200"
            >
              <Plus className="w-3.5 h-3.5" /> Adicionar exercício
            </button>
          </div>
        </div>

        {showAddForm && (
          <form onSubmit={handleSubmit} className="bg-zinc-950/70 border border-zinc-800 rounded-xl p-3 space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-6 gap-2">
              <input
                type="text"
                required
                placeholder="Nome do exercício (ex: Crucifixo inclinado)"
                value={form.nome}
                onChange={(e) => setForm((p) => ({ ...p, nome: e.target.value }))}
                className="sm:col-span-2 bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="text"
                placeholder="Séries (ex: 3x12)"
                value={form.series}
                onChange={(e) => setForm((p) => ({ ...p, series: e.target.value }))}
                className="bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="text"
                placeholder="Descanso (60s)"
                value={form.descanso}
                onChange={(e) => setForm((p) => ({ ...p, descanso: e.target.value }))}
                className="bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="text"
                placeholder="Músculo"
                value={form.musculo}
                onChange={(e) => setForm((p) => ({ ...p, musculo: e.target.value }))}
                className="bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="text"
                placeholder="Carga (kg)"
                value={form.carga}
                onChange={(e) => setForm((p) => ({ ...p, carga: e.target.value }))}
                className="bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => { setShowAddForm(false); setForm(EMPTY_EXERCISE); }}
                className="px-3 py-1.5 rounded-lg bg-zinc-800 text-xs text-zinc-300"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold"
              >
                Salvar exercício
              </button>
            </div>
          </form>
        )}

        {current.exercicios.length === 0 ? (
          <p className="text-xs text-zinc-500 py-4 text-center">
            Nenhum exercício nesta ficha. Clique em <strong className="text-orange-300">Gerar novo exercício</strong>, <strong className="text-zinc-200">Adicionar exercício</strong> ou use <strong className="text-orange-400">Gerar novo treino</strong>.
          </p>
        ) : (
          <div className="space-y-2">
            {current.exercicios.map((ex) => (
              <div
                key={ex.id}
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl border ${
                  ex.feito ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-zinc-950/60 border-zinc-800'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button onClick={() => onToggleExercise(activeKey, ex.id)} className="mt-0.5 text-orange-400">
                    {ex.feito ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Circle className="w-5 h-5" />}
                  </button>
                  <div>
                    <p className={`text-sm font-semibold ${ex.feito ? 'line-through text-zinc-500' : 'text-white'}`}>
                      {ex.nome}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {ex.series} • Descanso: {ex.descanso} • {ex.musculo}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pl-8 sm:pl-0">
                  <input
                    type="text"
                    value={ex.carga}
                    onChange={(e) => onUpdateLoad(activeKey, ex.id, e.target.value)}
                    placeholder="kg"
                    className="w-16 bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1 text-xs text-white text-center"
                  />
                  <button
                    onClick={() => onOpenExerciseSwap(activeKey, ex)}
                    title="Trocar exercício com IA"
                    className="p-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-orange-300"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onOpenDemo(ex)}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-800 text-xs text-zinc-200"
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-orange-400" /> Ver
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

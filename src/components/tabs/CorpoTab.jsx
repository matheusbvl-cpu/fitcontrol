import React, { useState } from 'react';
import { Calendar, Camera, Trash2 } from 'lucide-react';
import { calcNavyBf } from '../../utils/bodyCalc';

const emptyForm = () => ({ id: null, data: new Date().toISOString().split('T')[0], peso: '', bfManual: '', pescoco: '', cintura: '', quadril: '' });

export default function CorpoTab({ state, onSaveBodyLog, onDeleteBodyLog, onAddPhoto, onDeletePhoto }) {
  const [form, setForm] = useState(emptyForm);
  const [photoAngle, setPhotoAngle] = useState('Frente');

  const ordered = [...state.bodyLogs].reverse();
  const weights = ordered.map((l) => Number(l.peso)).filter((n) => !isNaN(n));
  const meta = Number(state.bodyProfile.metaPeso || weights[weights.length - 1] || 75);
  const minW = Math.min(...weights, meta) - 1;
  const maxW = Math.max(...weights, meta) + 1;
  const range = Math.max(1, maxW - minW);
  const toY = (w) => 90 - ((w - minW) / range) * 75;
  const pts = ordered.map((l, i) => `${ordered.length === 1 ? 150 : 20 + (i / (ordered.length - 1)) * 260},${toY(Number(l.peso))}`).join(' ');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Corpo & Evolução</h2>
        <p className="text-sm text-zinc-400">Peso, estimativa de BF%, gráfico de evolução e fotos.</p>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); if (!form.peso) return; onSaveBodyLog({ ...form, id: form.id || `bl-${Date.now()}`, peso: Number(form.peso), pescoco: Number(form.pescoco) || '', cintura: Number(form.cintura) || '', quadril: Number(form.quadril) || '' }); setForm(emptyForm()); }} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
        <h3 className="font-bold text-white text-sm">{form.id ? 'Editar Registro Corporal' : 'Novo Registro Corporal'}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
          <input type="date" value={form.data} onChange={(e) => setForm((p) => ({ ...p, data: e.target.value }))} className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white" />
          <input type="number" step="0.1" required placeholder="Peso (kg)" value={form.peso} onChange={(e) => setForm((p) => ({ ...p, peso: e.target.value }))} className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white" />
          <input type="number" step="0.1" placeholder="BF%" value={form.bfManual} onChange={(e) => setForm((p) => ({ ...p, bfManual: e.target.value }))} className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white" />
          <input type="number" step="0.1" placeholder="Pescoço" value={form.pescoco} onChange={(e) => setForm((p) => ({ ...p, pescoco: e.target.value }))} className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white" />
          <input type="number" step="0.1" placeholder="Cintura" value={form.cintura} onChange={(e) => setForm((p) => ({ ...p, cintura: e.target.value }))} className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white" />
          <input type="number" step="0.1" placeholder="Quadril" value={form.quadril} onChange={(e) => setForm((p) => ({ ...p, quadril: e.target.value }))} className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white" />
        </div>
        <div className="flex justify-end gap-2">
          {form.id && <button type="button" onClick={() => setForm(emptyForm())} className="px-3 py-1.5 rounded-xl bg-zinc-800 text-xs text-zinc-300">Cancelar</button>}
          <button type="submit" className="px-4 py-1.5 rounded-xl bg-orange-500 text-white text-xs font-semibold">Salvar medição</button>
        </div>
      </form>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
        <h3 className="font-bold text-white text-sm">Gráfico de Evolução (Peso vs. Meta)</h3>
        {state.bodyLogs.length === 0 ? <p className="text-xs text-zinc-500">Registre sua primeira medição acima.</p> : (
          <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-3">
            <svg viewBox="0 0 300 110" className="w-full h-32">
              {state.bodyProfile.metaPeso && <line x1="10" x2="290" y1={toY(meta)} y2={toY(meta)} stroke="#10b981" strokeDasharray="4 4" strokeWidth="1.5" />}
              {ordered.length > 1 && <polyline fill="none" stroke="#f97316" strokeWidth="2.5" points={pts} />}
              {ordered.map((l, i) => {
                const x = ordered.length === 1 ? 150 : 20 + (i / (ordered.length - 1)) * 260;
                const y = toY(Number(l.peso));
                return <g key={l.id}><circle cx={x} cy={y} r="4" fill="#f97316" /><text x={x} y={y - 8} fill="#e4e4e7" fontSize="9" textAnchor="middle">{l.peso}</text></g>;
              })}
            </svg>
          </div>
        )}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
        <h3 className="font-bold text-white text-sm">Histórico de Medições</h3>
        <div className="space-y-2">
          {state.bodyLogs.map((log) => (
            <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 bg-zinc-950/60 border border-zinc-800 rounded-xl px-3.5 py-2.5">
              <div>
                <p className="text-xs font-bold text-white flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-orange-400" /> {log.data} — {log.peso} kg</p>
                <p className="text-[11px] text-zinc-400">BF%: {calcNavyBf(state.bodyProfile, log) || '—'}% • Cintura: {log.cintura || '—'} cm</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setForm(log)} className="text-xs text-sky-400 hover:underline">Editar</button>
                <button onClick={() => onDeleteBodyLog(log.id)} className="text-xs text-red-400 hover:underline">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-white text-sm flex items-center gap-1.5"><Camera className="w-4 h-4 text-orange-400" /> Fotos de Evolução</h3>
          <div className="flex items-center gap-2">
            <select value={photoAngle} onChange={(e) => setPhotoAngle(e.target.value)} className="bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 text-xs text-white">
              <option value="Frente">Frente</option><option value="Lado">Lado</option><option value="Costas">Costas</option>
            </select>
            <label className="cursor-pointer px-3 py-1 rounded-lg bg-orange-500 text-white text-xs font-semibold">
              Enviar foto
              <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => onAddPhoto({ id: `ph-${Date.now()}`, data: new Date().toISOString().split('T')[0], angulo: photoAngle, url: String(ev.target?.result || '') });
                reader.readAsDataURL(file);
                e.target.value = '';
              }} />
            </label>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(state.bodyPhotos || []).map((ph) => (
            <div key={ph.id} className="relative bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
              <img src={ph.url} alt={ph.angulo} className="w-full h-36 object-cover" />
              <div className="p-2 flex items-center justify-between">
                <div><p className="text-[11px] font-semibold text-white">{ph.angulo}</p><p className="text-[10px] text-zinc-400">{ph.data}</p></div>
                <button onClick={() => onDeletePhoto(ph.id)} className="text-zinc-400 hover:text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

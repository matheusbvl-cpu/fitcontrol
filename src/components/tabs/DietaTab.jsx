import React, { useState } from 'react';
import { CheckCircle2, Circle, Sparkles, ShoppingCart, Plus, Trash2 } from 'lucide-react';

const EMPTY_FOOD = { nome: '', kcal: '', p: '', c: '', g: '', categoria: 'carbo' };

export default function DietaTab({ state, onOpenAi, onToggleMeal, onOpenFoodSwap, onAddFood, onToggleShopping, onAddShopping, onClearBoughtShopping }) {
  const [subTab, setSubTab] = useState('refeicoes');
  const [categoryFilter, setCategoryFilter] = useState('Todos');
  const [newShoppingName, setNewShoppingName] = useState('');
  const [newShoppingCat, setNewShoppingCat] = useState('Proteínas');
  const [addFoodMealId, setAddFoodMealId] = useState(null);
  const [foodForm, setFoodForm] = useState(EMPTY_FOOD);

  const realKcal = (state.meals || []).reduce((acc, m) => acc + Number(m.kcal || 0), 0);
  const realProt = Math.round((state.meals || []).reduce((acc, m) => acc + Number(m.proteina || 0), 0));
  const realCarbo = Math.round((state.meals || []).reduce((acc, m) => acc + (m.alimentos || []).reduce((a, it) => a + Number(it.c || 0), 0), 0));
  const realGord = Math.round((state.meals || []).reduce((acc, m) => acc + (m.alimentos || []).reduce((a, it) => a + Number(it.g || 0), 0), 0));

  const targets = state.dietTargets || {};
  const kcalTarget = realKcal > 0 ? realKcal : (targets.kcal || 0);
  const protTarget = realProt > 0 ? realProt : (targets.proteina || 0);
  const tdee = targets.tdee || 0;
  const gastoAtiv = targets.gastoAtividades || 0;
  const saldo = tdee > 0 ? kcalTarget - tdee : (targets.saldoCalorico || 0);
  const saldoPct = tdee > 0 ? Math.round((saldo / tdee) * 100) : (targets.saldoPct || 0);

  const filteredShopping = categoryFilter === 'Todos' ? state.shoppingList : state.shoppingList.filter((it) => it.categoria === categoryFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-white">Dieta & Compras</h2>
          <p className="text-sm text-zinc-400">
            {kcalTarget > 0
              ? `Meta ofertada: ${kcalTarget} kcal • P: ${protTarget}g • C: ${realCarbo}g • G: ${realGord}g`
              : 'Nenhuma meta definida ainda.'}
          </p>
          {tdee > 0 && (
            <p className="text-xs text-zinc-400 mt-0.5">
              TDEE ~{tdee} kcal (inclui ~{gastoAtiv} kcal/dia de atividades) •{' '}
              <span className={saldo < -50 ? 'text-emerald-400 font-semibold' : saldo > 50 ? 'text-amber-400 font-semibold' : 'text-zinc-300 font-semibold'}>
                {saldo < -50
                  ? `Déficit de ${Math.abs(saldo)} kcal (${saldoPct}%)`
                  : saldo > 50
                  ? `Superávit de ${saldo} kcal (+${saldoPct}%)`
                  : 'Manutenção calórica'}
              </span>
            </p>
          )}
        </div>
        <button onClick={onOpenAi} className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold">
          <Sparkles className="w-4 h-4" /> Gerar nova dieta
        </button>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setSubTab('refeicoes')} className={`px-4 py-2 rounded-xl text-sm font-semibold ${subTab === 'refeicoes' ? 'bg-amber-500 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400'}`}>Refeições do Dia</button>
        <button onClick={() => setSubTab('compras')} className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold ${subTab === 'compras' ? 'bg-amber-500 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400'}`}><ShoppingCart className="w-4 h-4" /> Compras</button>
      </div>

      {subTab === 'refeicoes' ? (
        state.meals.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-center text-xs text-zinc-500">Nenhuma refeição cadastrada. Use <strong className="text-orange-400">Gerar nova dieta</strong>.</div>
        ) : (
          <div className="space-y-3">
            {state.meals.map((m) => (
              <div key={m.id} className={`bg-zinc-900 border rounded-2xl p-4 space-y-3 ${m.feita ? 'border-emerald-500/40' : 'border-zinc-800'}`}>
                <div className="flex items-center gap-3">
                  <button onClick={() => onToggleMeal(m.id)}>{m.feita ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Circle className="w-5 h-5 text-zinc-500" />}</button>
                  <div>
                    <h3 className="font-bold text-white text-sm">{m.nome} <span className="text-xs font-normal text-zinc-400">• {m.horario}</span></h3>
                    <p className="text-xs text-amber-400 font-semibold">{m.kcal} kcal • {m.proteina}g proteína</p>
                  </div>
                </div>
                <div className="space-y-1.5 pl-8">
                  {(m.alimentos || []).map((al) => (
                    <div key={al.id} className="flex items-center justify-between gap-2 bg-zinc-950/60 border border-zinc-800 rounded-xl px-3 py-2">
                      <div>
                        <p className="text-xs font-semibold text-zinc-100">{al.nome}</p>
                        <p className="text-[11px] text-zinc-400">{al.kcal} kcal • P: {al.p}g • C: {al.c}g • G: {al.g}g</p>
                      </div>
                      <button onClick={() => onOpenFoodSwap(m.id, m.nome, al)} className="p-2 rounded-lg bg-zinc-800 border border-zinc-700 text-orange-300"><Sparkles className="w-3.5 h-3.5" /></button>
                    </div>
                  ))}
                  {addFoodMealId === m.id ? (
                    <form onSubmit={(e) => { e.preventDefault(); if (!foodForm.nome.trim()) return; onAddFood(m.id, { id: `al-${Date.now()}`, nome: foodForm.nome.trim(), kcal: Number(foodForm.kcal) || 0, p: Number(foodForm.p) || 0, c: Number(foodForm.c) || 0, g: Number(foodForm.g) || 0, categoria: foodForm.categoria }); setFoodForm(EMPTY_FOOD); setAddFoodMealId(null); }} className="bg-zinc-950/70 border border-zinc-800 rounded-xl p-3 space-y-2">
                      <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                        <input type="text" required placeholder="Alimento" value={foodForm.nome} onChange={(e) => setFoodForm((p) => ({ ...p, nome: e.target.value }))} className="col-span-2 bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white" />
                        <input type="number" placeholder="kcal" value={foodForm.kcal} onChange={(e) => setFoodForm((p) => ({ ...p, kcal: e.target.value }))} className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-white" />
                        <input type="number" placeholder="P" value={foodForm.p} onChange={(e) => setFoodForm((p) => ({ ...p, p: e.target.value }))} className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-white" />
                        <input type="number" placeholder="C" value={foodForm.c} onChange={(e) => setFoodForm((p) => ({ ...p, c: e.target.value }))} className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-white" />
                        <input type="number" placeholder="G" value={foodForm.g} onChange={(e) => setFoodForm((p) => ({ ...p, g: e.target.value }))} className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-white" />
                      </div>
                      <div className="flex justify-end gap-2">
                        <button type="button" onClick={() => setAddFoodMealId(null)} className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 text-xs">Cancelar</button>
                        <button type="submit" className="px-3 py-1 rounded-lg bg-amber-500 text-white text-xs font-semibold">Salvar</button>
                      </div>
                    </form>
                  ) : (
                    <button type="button" onClick={() => setAddFoodMealId(m.id)} className="flex items-center gap-1 text-[11px] font-semibold text-amber-400"><Plus className="w-3.5 h-3.5" /> Adicionar alimento</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="space-y-4">
          <form onSubmit={(e) => { e.preventDefault(); if (!newShoppingName.trim()) return; onAddShopping({ id: `s-${Date.now()}`, nome: newShoppingName.trim(), categoria: newShoppingCat, comprado: false }); setNewShoppingName(''); }} className="flex flex-wrap gap-2">
            <input type="text" value={newShoppingName} onChange={(e) => setNewShoppingName(e.target.value)} placeholder="Novo item" className="flex-1 min-w-[180px] bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white" />
            <select value={newShoppingCat} onChange={(e) => { setNewShoppingCat(e.target.value); setCategoryFilter(e.target.value); }} className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white">
              {['Proteínas', 'Carboidratos', 'Hortifruti', 'Gorduras', 'Extras'].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <button type="submit" className="px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-semibold">Adicionar</button>
          </form>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {['Todos', 'Proteínas', 'Carboidratos', 'Hortifruti', 'Gorduras', 'Extras'].map((c) => (
                <button key={c} onClick={() => setCategoryFilter(c)} className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryFilter === c ? 'bg-amber-500 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400'}`}>{c}</button>
              ))}
            </div>
            <button onClick={onClearBoughtShopping} className="text-xs text-zinc-400 hover:text-red-400 flex items-center gap-1"><Trash2 className="w-3.5 h-3.5" /> Limpar comprados</button>
          </div>
          <div className="space-y-1.5">
            {filteredShopping.map((it) => (
              <div key={it.id} onClick={() => onToggleShopping(it.id)} className="cursor-pointer flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  {it.comprado ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Circle className="w-4 h-4 text-zinc-500" />}
                  <span className={`text-xs font-semibold ${it.comprado ? 'line-through text-zinc-500' : 'text-white'}`}>{it.nome}</span>
                </div>
                <span className="text-[11px] text-zinc-400">{it.categoria}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

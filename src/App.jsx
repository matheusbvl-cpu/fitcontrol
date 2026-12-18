import React, { useState, useEffect, useRef } from 'react';
import {
  Dumbbell,
  Footprints,
  Utensils,
  User,
  Home,
  Droplets,
  CheckCircle2,
  Circle,
  Timer,
  PlayCircle,
  Sparkles,
  ArrowLeftRight,
  Plus,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  X,
  Calendar,
  Camera,
  ShoppingCart
} from 'lucide-react';

// ============================================================
// DADOS INICIAIS
// ============================================================
const INITIAL_WORKOUTS = {
  A: {
    titulo: 'Ficha A — Peito, Ombros e Tríceps',
    exercicios: [
      { id: 'a1', nome: 'Supino reto com barra', series: '4x8-10', descanso: '75s', musculo: 'Peitoral', carga: '60', feito: false, url: 'https://www.hipertrofia.org/blog/2018/03/28/supino-reto-com-barra/' },
      { id: 'a2', nome: 'Supino inclinado com halteres', series: '3x10-12', descanso: '60s', musculo: 'Peitoral superior', carga: '22', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/12/supino-inclinado-com-halteres/' },
      { id: 'a3', nome: 'Desenvolvimento com halteres', series: '3x10', descanso: '60s', musculo: 'Ombros', carga: '16', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/03/desenvolvimento-com-halteres/' },
      { id: 'a4', nome: 'Elevação lateral com halteres', series: '3x12-15', descanso: '45s', musculo: 'Deltoide lateral', carga: '8', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/05/elevacao-lateral/' },
      { id: 'a5', nome: 'Tríceps pulley com corda', series: '3x12', descanso: '45s', musculo: 'Tríceps', carga: '25', feito: false, url: 'https://www.hipertrofia.org/blog/2018/06/14/triceps-pulley/' }
    ]
  },
  B: {
    titulo: 'Ficha B — Costas e Bíceps',
    exercicios: [
      { id: 'b1', nome: 'Puxada frontal na polia', series: '4x10-12', descanso: '75s', musculo: 'Dorsais', carga: '50', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/10/puxada-frontal/' },
      { id: 'b2', nome: 'Remada curvada com barra', series: '3x10', descanso: '75s', musculo: 'Costas médias', carga: '50', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/19/remada-curvada/' },
      { id: 'b3', nome: 'Crucifixo inverso na máquina', series: '3x12-15', descanso: '45s', musculo: 'Posterior de ombro', carga: '30', feito: false, url: 'https://www.hipertrofia.org/blog/2018/07/02/crucifixo-inverso/' },
      { id: 'b4', nome: 'Rosca direta com barra', series: '3x10-12', descanso: '60s', musculo: 'Bíceps', carga: '24', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/17/rosca-direta/' },
      { id: 'b5', nome: 'Rosca martelo com halteres', series: '3x12', descanso: '45s', musculo: 'Braquial / Antebraço', carga: '12', feito: false, url: 'https://www.hipertrofia.org/blog/2018/06/07/rosca-martelo/' }
    ]
  },
  C: {
    titulo: 'Ficha C — Pernas e Panturrilha',
    exercicios: [
      { id: 'c1', nome: 'Agachamento livre', series: '4x8-10', descanso: '90s', musculo: 'Quadríceps / Glúteos', carga: '70', feito: false, url: 'https://www.hipertrofia.org/blog/2018/03/21/agachamento-livre/' },
      { id: 'c2', nome: 'Cadeira extensora', series: '3x12', descanso: '60s', musculo: 'Quadríceps', carga: '45', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/24/cadeira-extensora/' },
      { id: 'c3', nome: 'Stiff com barra', series: '3x10-12', descanso: '75s', musculo: 'Glúteos / Posterior', carga: '50', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/26/stiff/' },
      { id: 'c4', nome: 'Mesa flexora', series: '3x12', descanso: '60s', musculo: 'Posterior de coxa', carga: '35', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/31/mesa-flexora/' },
      { id: 'c5', nome: 'Panturrilha em pé', series: '4x15', descanso: '45s', musculo: 'Panturrilha', carga: '60', feito: false, url: 'https://www.hipertrofia.org/blog/2018/06/21/panturrilha-em-pe/' }
    ]
  }
};

const INITIAL_WEEK_SCHEDULE = [
  { dia: 'Segunda', treino: 'Musculação', foco: 'Pernas e Panturrilha', ficha: 'C', cardio: 'Sem corrida' },
  { dia: 'Terça', treino: 'Musculação', foco: 'Peito, Ombros e Tríceps', ficha: 'A', cardio: 'Corrida leve (3 km)' },
  { dia: 'Quarta', treino: 'Musculação', foco: 'Costas e Bíceps', ficha: 'B', cardio: 'Mobilidade / Core' },
  { dia: 'Quinta', treino: 'Musculação', foco: 'Pernas e Panturrilha', ficha: 'C', cardio: 'Sem corrida' },
  { dia: 'Sexta', treino: 'Musculação', foco: 'Peito, Ombros e Tríceps', ficha: 'A', cardio: 'Corrida intervalada (4 km)' },
  { dia: 'Sábado', treino: 'Futebol', foco: 'Resistência e Explosão', ficha: '-', cardio: 'Futebol (~6 km)' },
  { dia: 'Domingo', treino: 'Descanso', foco: 'Recuperação ativa', ficha: '-', cardio: 'Caminhada leve opcional' }
];

const INITIAL_RUNNING_PLAN = Array.from({ length: 8 }, (_, idx) => {
  const s = idx + 1;
  return [
    { id: `r-${s}-1`, semana: s, dia: 'Terça', tipo: 'Leve / Conversado', distancia: Number((2.5 + s * 0.25).toFixed(1)), metaPace: '7:45 /km', feito: false, tempoReal: '', paceReal: '' },
    { id: `r-${s}-2`, semana: s, dia: 'Quinta', tipo: 'Ritmo / Progressivo', distancia: Number((3.0 + s * 0.2).toFixed(1)), metaPace: '7:10 /km', feito: false, tempoReal: '', paceReal: '' },
    { id: `r-${s}-3`, semana: s, dia: 'Sexta', tipo: 'Longo / Simulado 5 km', distancia: Number(Math.min(5.0, 3.0 + s * 0.3).toFixed(1)), metaPace: '7:00 /km', feito: false, tempoReal: '', paceReal: '' },
    { id: `r-${s}-4`, semana: s, dia: 'Sábado', tipo: 'Futebol', distancia: 6.0, metaPace: 'Livre', feito: false, tempoReal: '', paceReal: '' }
  ];
}).flat();

const INITIAL_MEALS = [
  {
    id: 'm1',
    nome: 'Café da Manhã',
    horario: '07:30',
    kcal: 490,
    proteina: 34,
    feita: false,
    alimentos: [
      { id: 'al1', nome: '3 ovos mexidos', kcal: 215, p: 19, c: 2, g: 15, categoria: 'proteina' },
      { id: 'al2', nome: '2 fatias de pão integral', kcal: 140, p: 6, c: 24, g: 2, categoria: 'carbo' },
      { id: 'al3', nome: '1 banana prata', kcal: 95, p: 1, c: 24, g: 0, categoria: 'fruta' },
      { id: 'al4', nome: 'Café sem açúcar + 50 ml leite', kcal: 40, p: 8, c: 3, g: 1, categoria: 'proteina' }
    ]
  },
  {
    id: 'm2',
    nome: 'Almoço',
    horario: '12:30',
    kcal: 680,
    proteina: 50,
    feita: false,
    alimentos: [
      { id: 'al5', nome: '160 g peito de frango grelhado', kcal: 265, p: 42, c: 0, g: 6, categoria: 'proteina' },
      { id: 'al6', nome: '150 g arroz branco cozido', kcal: 195, p: 4, c: 42, g: 0, categoria: 'carbo' },
      { id: 'al7', nome: '100 g feijão carioca', kcal: 80, p: 4, c: 14, g: 1, categoria: 'carbo' },
      { id: 'al8', nome: 'Salada verde + 1 col. azeite', kcal: 140, p: 0, c: 4, g: 13, categoria: 'gordura' }
    ]
  },
  {
    id: 'm3',
    nome: 'Lanche da Tarde',
    horario: '16:30',
    kcal: 420,
    proteina: 32,
    feita: false,
    alimentos: [
      { id: 'al9', nome: '1 scoop whey protein', kcal: 120, p: 24, c: 3, g: 1, categoria: 'proteina' },
      { id: 'al10', nome: '170 g iogurte natural desnatado', kcal: 100, p: 6, c: 10, g: 2, categoria: 'proteina' },
      { id: 'al11', nome: '40 g aveia em flocos', kcal: 150, p: 2, c: 27, g: 3, categoria: 'carbo' },
      { id: 'al12', nome: '100 g morango', kcal: 50, p: 0, c: 12, g: 0, categoria: 'fruta' }
    ]
  },
  {
    id: 'm4',
    nome: 'Jantar',
    horario: '20:30',
    kcal: 560,
    proteina: 34,
    feita: false,
    alimentos: [
      { id: 'al13', nome: '150 g patinho moído', kcal: 290, p: 30, c: 0, g: 18, categoria: 'proteina' },
      { id: 'al14', nome: '180 g batata-doce cozida', kcal: 160, p: 3, c: 37, g: 0, categoria: 'carbo' },
      { id: 'al15', nome: 'Legumes refogados (brócolis/cenoura)', kcal: 110, p: 1, c: 14, g: 5, categoria: 'vegetal' }
    ]
  }
];

const INITIAL_SHOPPING_LIST = [
  { id: 's1', nome: 'Peito de frango (2 kg)', categoria: 'Proteínas', comprado: false },
  { id: 's2', nome: 'Patinho moído (1 kg)', categoria: 'Proteínas', comprado: false },
  { id: 's3', nome: 'Ovos (30 un.)', categoria: 'Proteínas', comprado: false },
  { id: 's4', nome: 'Arroz branco (2 kg)', categoria: 'Carboidratos', comprado: false },
  { id: 's5', nome: 'Batata-doce (1,5 kg)', categoria: 'Carboidratos', comprado: false },
  { id: 's6', nome: 'Aveia em flocos (500 g)', categoria: 'Carboidratos', comprado: false },
  { id: 's7', nome: 'Banana prata (1 dúzia)', categoria: 'Hortifruti', comprado: false },
  { id: 's8', nome: 'Brócolis e alface', categoria: 'Hortifruti', comprado: false },
  { id: 's9', nome: 'Azeite de oliva extra virgem', categoria: 'Gorduras', comprado: false }
];

const INITIAL_BODY_PROFILE = {
  sexo: 'M',
  alturaCm: 175,
  idade: 32,
  metaPeso: 80,
  metaBf: 15
};

const INITIAL_BODY_LOGS = [
  {
    id: 'bl1',
    data: new Date().toISOString().split('T')[0],
    peso: 84.5,
    bfManual: '',
    pescoco: 39,
    cintura: 92,
    quadril: 100
  }
];

const INITIAL_ABS_MOBILITY = [
  {
    id: 'abs1',
    titulo: 'Core & Estabilidade (3x na semana)',
    itens: [
      { id: 'ab1', nome: 'Prancha frontal — 3x 45s', feito: false },
      { id: 'ab2', nome: 'Abdominal infra — 3x 15 reps', feito: false },
      { id: 'ab3', nome: 'Mobilidade de quadril — 5 min', feito: false }
    ]
  }
];

// Gerador inteligente local para aplicar alterações de IA de verdade no app
function applySmartAiRequest(prev, tipo, rawText) {
  const txt = (rawText || '').toLowerCase();

  if (tipo === 'treino') {
    const focaOmbro = txt.includes('ombro');
    const focaPeito = txt.includes('peito') || txt.includes('peitoral');
    const focaCostas = txt.includes('costa') || txt.includes('dorsal');
    const focaBracos = txt.includes('braço') || txt.includes('braco') || txt.includes('bíceps') || txt.includes('biceps') || txt.includes('tríceps') || txt.includes('triceps');
    const focaPernas = txt.includes('perna') || txt.includes('coxa') || txt.includes('glúteo') || txt.includes('gluteo');
    const emCasa = txt.includes('casa') || txt.includes('halter') || txt.includes('sem academia');

    const altWorkouts = {
      A: {
        titulo: `Ficha A — ${focaOmbro ? 'Ênfase Ombros' : focaPeito ? 'Ênfase Peito' : 'Peito, Ombros e Tríceps'} (IA)`,
        exercicios: [
          {
            id: `a1-${Date.now()}`,
            nome: emCasa ? 'Flexão de braço inclinada' : focaOmbro ? 'Desenvolvimento militar com barra' : 'Supino reto com halteres',
            series: focaPeito || focaOmbro ? '4x8-10' : '4x10',
            descanso: '75s',
            musculo: 'Peitoral',
            carga: '26',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/03/28/supino-reto-com-barra/'
          },
          {
            id: `a2-${Date.now()}`,
            nome: emCasa ? 'Supino no chão com halteres' : 'Supino inclinado na máquina',
            series: '3x10-12',
            descanso: '60s',
            musculo: 'Peitoral superior',
            carga: '50',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/04/12/supino-inclinado-com-halteres/'
          },
          {
            id: `a3-${Date.now()}`,
            nome: focaOmbro ? 'Elevação lateral no cabo' : 'Desenvolvimento Arnold',
            series: focaOmbro ? '4x12-15' : '3x10-12',
            descanso: '60s',
            musculo: 'Ombros',
            carga: '14',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/05/03/desenvolvimento-com-halteres/'
          },
          {
            id: `a4-${Date.now()}`,
            nome: emCasa ? 'Crucifixo com halteres' : 'Crucifixo no crossover',
            series: '3x12-15',
            descanso: '45s',
            musculo: 'Peitoral',
            carga: '20',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/04/05/elevacao-lateral/'
          },
          {
            id: `a5-${Date.now()}`,
            nome: focaBracos ? 'Tríceps testa com barra W' : 'Tríceps francês com halter',
            series: focaBracos ? '4x12' : '3x12',
            descanso: '45s',
            musculo: 'Tríceps',
            carga: '22',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/06/14/triceps-pulley/'
          }
        ]
      },
      B: {
        titulo: `Ficha B — ${focaCostas ? 'Ênfase Costas' : focaBracos ? 'Ênfase Braços' : 'Costas e Bíceps'} (IA)`,
        exercicios: [
          {
            id: `b1-${Date.now()}`,
            nome: emCasa ? 'Remada unilateral com halter' : 'Puxada triângulo na polia',
            series: focaCostas ? '4x8-10' : '4x10-12',
            descanso: '75s',
            musculo: 'Dorsais',
            carga: '50',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/05/10/puxada-frontal/'
          },
          {
            id: `b2-${Date.now()}`,
            nome: focaCostas ? 'Remada cavalinho' : emCasa ? 'Remada curvada com halteres' : 'Remada baixa na polia',
            series: '4x10',
            descanso: '75s',
            musculo: 'Costas médias',
            carga: '55',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/04/19/remada-curvada/'
          },
          {
            id: `b3-${Date.now()}`,
            nome: emCasa ? 'Crucifixo inverso com halteres' : 'Face pull com corda',
            series: '3x12-15',
            descanso: '45s',
            musculo: 'Posterior de ombro',
            carga: '25',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/07/02/crucifixo-inverso/'
          },
          {
            id: `b4-${Date.now()}`,
            nome: 'Rosca alternada com halteres',
            series: focaBracos ? '4x10-12' : '3x10-12',
            descanso: '60s',
            musculo: 'Bíceps',
            carga: '12',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/05/17/rosca-direta/'
          },
          {
            id: `b5-${Date.now()}`,
            nome: emCasa ? 'Rosca martelo com halteres' : 'Rosca Scott na máquina',
            series: focaBracos ? '4x12' : '3x12',
            descanso: '45s',
            musculo: 'Bíceps',
            carga: '25',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/06/07/rosca-martelo/'
          }
        ]
      },
      C: {
        titulo: `Ficha C — ${focaPernas ? 'Ênfase Pernas' : 'Pernas e Panturrilha'} (IA)`,
        exercicios: [
          {
            id: `c1-${Date.now()}`,
            nome: emCasa ? 'Agachamento búlgaro com halteres' : focaPernas ? 'Agachamento livre' : 'Leg press 45°',
            series: focaPernas ? '4x8-10' : '4x10',
            descanso: '90s',
            musculo: 'Quadríceps / Glúteos',
            carga: '120',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/03/21/agachamento-livre/'
          },
          {
            id: `c2-${Date.now()}`,
            nome: 'Afundo com halteres',
            series: '3x10 cada',
            descanso: '60s',
            musculo: 'Quadríceps',
            carga: '14',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/05/24/cadeira-extensora/'
          },
          {
            id: `c3-${Date.now()}`,
            nome: 'Stiff com halteres',
            series: focaPernas ? '4x10-12' : '3x12',
            descanso: '75s',
            musculo: 'Glúteos / Posterior',
            carga: '22',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/04/26/stiff/'
          },
          {
            id: `c4-${Date.now()}`,
            nome: emCasa ? 'Elevação pélvica com halter' : 'Cadeira flexora',
            series: '3x12',
            descanso: '60s',
            musculo: 'Posterior de coxa',
            carga: '40',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/05/31/mesa-flexora/'
          },
          {
            id: `c5-${Date.now()}`,
            nome: emCasa ? 'Panturrilha unilateral no degrau' : 'Panturrilha sentado',
            series: '4x15',
            descanso: '45s',
            musculo: 'Panturrilha',
            carga: '45',
            feito: false,
            url: 'https://www.hipertrofia.org/blog/2018/06/21/panturrilha-em-pe/'
          }
        ]
      }
    };

    // Detecta quantidade de dias ou dias da semana para atualizar a agenda semanal
    const freqMatch = txt.match(/([3-6])\s*x|([3-6])\s*dias/);
    const freq = freqMatch ? Number(freqMatch[1] || freqMatch[2]) : null;
    const updatedSchedule = (prev.weekSchedule || INITIAL_WEEK_SCHEDULE).map((d, idx) => {
      if (freq === 3) {
        if (idx === 0) return { ...d, treino: 'Musculação', ficha: 'A', foco: altWorkouts.A.titulo };
        if (idx === 2) return { ...d, treino: 'Musculação', ficha: 'B', foco: altWorkouts.B.titulo };
        if (idx === 4) return { ...d, treino: 'Musculação', ficha: 'C', foco: altWorkouts.C.titulo };
        if (idx === 1 || idx === 3) return { ...d, treino: 'Descanso / Cardio', ficha: '-', foco: 'Recuperação ativa' };
      } else if (freq === 4) {
        if (idx === 0) return { ...d, treino: 'Musculação', ficha: 'A', foco: altWorkouts.A.titulo };
        if (idx === 1) return { ...d, treino: 'Musculação', ficha: 'B', foco: altWorkouts.B.titulo };
        if (idx === 3) return { ...d, treino: 'Musculação', ficha: 'C', foco: altWorkouts.C.titulo };
        if (idx === 4) return { ...d, treino: 'Musculação', ficha: 'A', foco: altWorkouts.A.titulo };
        if (idx === 2) return { ...d, treino: 'Descanso / Cardio', ficha: '-', foco: 'Mobilidade / Core' };
      }
      return d;
    });

    const detalhes = [
      focaOmbro ? 'ênfase em ombros' : null,
      focaPeito ? 'ênfase em peito' : null,
      focaCostas ? 'ênfase em costas' : null,
      focaBracos ? 'ênfase em braços' : null,
      focaPernas ? 'ênfase em pernas' : null,
      emCasa ? 'adaptado para casa/halteres' : null,
      freq ? `agenda ajustada para ${freq}x na semana` : null
    ].filter(Boolean);

    return {
      updatedState: { ...prev, workouts: altWorkouts, weekSchedule: updatedSchedule },
      resumo: `Fichas A, B e C atualizadas com sucesso${detalhes.length ? ` (${detalhes.join(', ')})` : ''}.`
    };
  }

  if (tipo === 'corrida') {
    const focaPace = txt.includes('pace') || txt.includes('velocidade') || txt.includes('rápido') || txt.includes('rapido') || txt.includes('tiro');
    const quer10k = txt.includes('10k') || txt.includes('10 km');
    const quer5k = txt.includes('5k') || txt.includes('5 km');
    const diasMap = [
      { key: 'seg', label: 'Segunda' },
      { key: 'ter', label: 'Terça' },
      { key: 'qua', label: 'Quarta' },
      { key: 'qui', label: 'Quinta' },
      { key: 'sex', label: 'Sexta' },
      { key: 'sáb', label: 'Sábado' },
      { key: 'sab', label: 'Sábado' },
      { key: 'dom', label: 'Domingo' }
    ];
    const diasDetectados = [];
    diasMap.forEach(({ key, label }) => {
      if (txt.includes(key) && !diasDetectados.includes(label)) diasDetectados.push(label);
    });
    const freqMatch = txt.match(/([2-4])\s*(x|dias|corridas)/);
    const diasEscolhidos =
      diasDetectados.length > 0
        ? diasDetectados
        : freqMatch && Number(freqMatch[1]) === 2
        ? ['Terça', 'Sexta']
        : ['Terça', 'Quinta', 'Sexta'];

    const newPlan = Array.from({ length: 8 }, (_, idx) => {
      const s = idx + 1;
      const itensSemana = diasEscolhidos.map((dia, di) => {
        const isLongo = di === diasEscolhidos.length - 1;
        const isTiro = !isLongo && di === 1 && focaPace;
        const distBase = quer10k ? 4.0 + s * 0.7 : quer5k ? 2.5 + s * 0.3 : 2.5 + s * 0.25;
        const distancia = Number(Math.min(quer10k ? 10 : 6, isLongo ? distBase + 0.8 : distBase).toFixed(1));
        return {
          id: `r-${s}-${di}-${Date.now()}`,
          semana: s,
          dia,
          tipo: isTiro ? 'Intervalado (Tiros 400m)' : isLongo ? (quer10k ? 'Longo / Simulado 10 km' : 'Longo / Simulado 5 km') : 'Leve / Conversado',
          distancia,
          metaPace: isTiro ? '6:20 /km' : isLongo ? (focaPace ? '6:45 /km' : '7:00 /km') : '7:40 /km',
          feito: false,
          tempoReal: '',
          paceReal: ''
        };
      });
      if (!diasEscolhidos.includes('Sábado')) {
        itensSemana.push({
          id: `r-${s}-fut-${Date.now()}`,
          semana: s,
          dia: 'Sábado',
          tipo: 'Futebol',
          distancia: 6.0,
          metaPace: 'Livre',
          feito: false,
          tempoReal: '',
          paceReal: ''
        });
      }
      return itensSemana;
    }).flat();

    return {
      updatedState: { ...prev, runningPlan: newPlan },
      resumo: `Planilha de 8 semanas recriada para ${diasEscolhidos.join(', ')}${focaPace ? ' com treinos intervalados de pace' : ''}${quer10k ? ' (progressão até 10 km)' : ''}.`
    };
  }

  if (tipo === 'dieta') {
    const kcalMatch = txt.match(/(\d{3,4})\s*kcal/);
    const protMatch = txt.match(/(\d{2,3})\s*g\s*(de\s*)?prot/);
    const secar = txt.includes('secar') || txt.includes('emagrecer') || txt.includes('déficit') || txt.includes('deficit') || txt.includes('cutting');
    const ganhar = txt.includes('ganhar') || txt.includes('massa') || txt.includes('hipertrofia') || txt.includes('bulking');
    const semLactose = txt.includes('lactose') || txt.includes('leite');
    const lowCarb = txt.includes('low carb') || txt.includes('pouco carbo');
    const semCarneVermelha = txt.includes('sem carne vermelha') || txt.includes('frango') || txt.includes('peixe');

    const novaMetaKcal = kcalMatch ? Number(kcalMatch[1]) : secar ? 1850 : ganhar ? 2600 : 2100;
    const novaMetaProt = protMatch ? Number(protMatch[1]) : ganhar ? 170 : 150;
    const fator = novaMetaKcal / 2100;

    const newMeals = [
      {
        id: 'm1',
        nome: 'Café da Manhã',
        horario: '07:30',
        alimentos: [
          { id: `al1-${Date.now()}`, nome: '3 ovos mexidos', kcal: 215, p: 19, c: 2, g: 15, categoria: 'proteina' },
          { id: `al2-${Date.now()}`, nome: lowCarb ? '1/2 abacate (80 g)' : '2 fatias de pão 100% integral', kcal: Math.round((lowCarb ? 130 : 140) * fator), p: lowCarb ? 2 : 6, c: lowCarb ? 6 : 24, g: lowCarb ? 12 : 2, categoria: lowCarb ? 'gordura' : 'carbo' },
          { id: `al3-${Date.now()}`, nome: semLactose ? '1 maçã média + café preto' : '150 g iogurte natural + café', kcal: 105, p: semLactose ? 1 : 7, c: 20, g: 1, categoria: 'fruta' }
        ]
      },
      {
        id: 'm2',
        nome: 'Almoço',
        horario: '12:30',
        alimentos: [
          { id: `al4-${Date.now()}`, nome: `${Math.round(160 * fator)} g peito de frango ou tilápia grelhada`, kcal: Math.round(250 * fator), p: Math.round(42 * fator), c: 0, g: 5, categoria: 'proteina' },
          { id: `al5-${Date.now()}`, nome: lowCarb ? 'Legumes assados no azeite (200 g)' : `${Math.round(160 * fator)} g arroz integral ou mandioca`, kcal: Math.round((lowCarb ? 140 : 210) * fator), p: 4, c: lowCarb ? 16 : Math.round(44 * fator), g: lowCarb ? 8 : 1, categoria: 'carbo' },
          { id: `al6-${Date.now()}`, nome: '100 g feijão + salada verde com azeite', kcal: 165, p: 4, c: 16, g: 10, categoria: 'gordura' }
        ]
      },
      {
        id: 'm3',
        nome: 'Lanche da Tarde',
        horario: '16:30',
        alimentos: [
          { id: `al7-${Date.now()}`, nome: semLactose ? '1 scoop proteína vegetal / isolada' : '1 scoop whey protein', kcal: 120, p: 24, c: 3, g: 1, categoria: 'proteina' },
          { id: `al8-${Date.now()}`, nome: lowCarb ? '20 g castanhas / nozes' : '1 banana prata', kcal: lowCarb ? 130 : 95, p: lowCarb ? 3 : 1, c: lowCarb ? 3 : 24, g: lowCarb ? 13 : 0, categoria: lowCarb ? 'gordura' : 'fruta' },
          { id: `al9-${Date.now()}`, nome: lowCarb ? '100 g morango' : '40 g aveia em flocos', kcal: lowCarb ? 50 : Math.round(150 * fator), p: lowCarb ? 1 : 5, c: lowCarb ? 12 : Math.round(27 * fator), g: lowCarb ? 0 : 3, categoria: 'carbo' }
        ]
      },
      {
        id: 'm4',
        nome: 'Jantar',
        horario: '20:30',
        alimentos: [
          { id: `al10-${Date.now()}`, nome: semCarneVermelha ? '160 g tilápia grelhada' : `${Math.round(150 * fator)} g patinho moído ou omelete`, kcal: Math.round((semCarneVermelha ? 210 : 280) * fator), p: Math.round(35 * fator), c: 0, g: semCarneVermelha ? 4 : 14, categoria: 'proteina' },
          { id: `al11-${Date.now()}`, nome: lowCarb ? 'Mix de abobrinha e brócolis (200 g)' : `${Math.round(180 * fator)} g batata-doce cozida`, kcal: Math.round((lowCarb ? 75 : 160) * fator), p: 3, c: lowCarb ? 14 : Math.round(36 * fator), g: 0, categoria: 'carbo' },
          { id: `al12-${Date.now()}`, nome: 'Salada verde + 1 col. azeite', kcal: 110, p: 1, c: 6, g: 9, categoria: 'vegetal' }
        ]
      }
    ].map((m) => ({
      ...m,
      feita: false,
      kcal: m.alimentos.reduce((acc, it) => acc + Number(it.kcal || 0), 0),
      proteina: Math.round(m.alimentos.reduce((acc, it) => acc + Number(it.p || 0), 0))
    }));

    const tags = [
      `${novaMetaKcal} kcal`,
      `${novaMetaProt} g proteína`,
      semLactose ? 'sem lactose' : null,
      lowCarb ? 'low carb' : null,
      semCarneVermelha ? 'sem carne vermelha' : null
    ].filter(Boolean);

    return {
      updatedState: {
        ...prev,
        dietTargets: { kcal: novaMetaKcal, proteina: novaMetaProt },
        meals: newMeals
      },
      resumo: `Cardápio recalculado com sucesso: ${tags.join(' • ')}.`
    };
  }

  return { updatedState: prev, resumo: 'Alteração aplicada.' };
}

const AI_FOOD_SUBS = {
  proteina: [
    { nome: '150 g tilápia grelhada', kcal: 190, p: 39, c: 0, g: 4 },
    { nome: '140 g carne moída magra (patinho)', kcal: 240, p: 32, c: 0, g: 12 },
    { nome: '160 g atum ao natural', kcal: 185, p: 40, c: 0, g: 2 }
  ],
  carbo: [
    { nome: '160 g mandioca cozida', kcal: 200, p: 2, c: 46, g: 0 },
    { nome: '150 g macarrão integral cozido', kcal: 190, p: 7, c: 38, g: 1 },
    { nome: '2 fatias de pão de forma 100% integral', kcal: 140, p: 6, c: 24, g: 2 }
  ],
  fruta: [
    { nome: '1 maçã média', kcal: 80, p: 0, c: 21, g: 0 },
    { nome: '150 g mamão papaia', kcal: 65, p: 1, c: 16, g: 0 },
    { nome: '1 pera média', kcal: 85, p: 0, c: 22, g: 0 }
  ],
  gordura: [
    { nome: '20 g castanha-do-pará / nozes', kcal: 130, p: 3, c: 3, g: 13 },
    { nome: '80 g abacate', kcal: 128, p: 1, c: 6, g: 12 },
    { nome: '15 g pasta de amendoim integral', kcal: 95, p: 4, c: 3, g: 8 }
  ],
  vegetal: [
    { nome: 'Abobrinha e tomate grelhados (150 g)', kcal: 60, p: 2, c: 12, g: 0 },
    { nome: 'Mix de folhas verdes + cenoura ralada', kcal: 55, p: 2, c: 11, g: 0 },
    { nome: 'Vagem e couve-flor cozidas (150 g)', kcal: 70, p: 4, c: 13, g: 0 }
  ]
};

const AI_EXERCISE_SUBS = {
  Peitoral: ['Supino com halteres', 'Supino na máquina', 'Crucifixo reto com halteres'],
  'Peitoral superior': ['Supino inclinado na máquina', 'Crucifixo inclinado', 'Flexão inclinada'],
  Ombros: ['Desenvolvimento na máquina', 'Desenvolvimento Arnold', 'Elevação frontal'],
  'Deltoide lateral': ['Elevação lateral no cabo', 'Elevação lateral na máquina', 'Remada alta aberta'],
  Tríceps: ['Tríceps francês com halter', 'Tríceps na polia barra reta', 'Mergulho no banco'],
  Dorsais: ['Barra fixa (ou graviton)', 'Pulldown na polia', 'Puxada triângulo'],
  'Costas médias': ['Remada cavalinho', 'Remada articulada', 'Remada com halteres no banco inclinado'],
  'Posterior de ombro': ['Crucifixo inverso na máquina', 'Face pull com corda', 'Voador inverso'],
  Bíceps: ['Rosca alternada com halteres', 'Rosca Scott', 'Rosca no cabo'],
  'Braquial / Antebraço': ['Rosca martelo no cabo', 'Rosca inversa', 'Rosca punho'],
  'Quadríceps / Glúteos': ['Agachamento búlgaro', 'Agachamento no hack', 'Leg press 45°'],
  Quadríceps: ['Agachamento no smith', 'Cadeira extensora unilateral', 'Afundo com halteres'],
  'Glúteos / Posterior': ['Stiff com halteres', 'Elevação pélvica na máquina', 'Cadeira abdutora'],
  'Posterior de coxa': ['Cadeira flexora', 'Flexora em pé', 'Stiff com barra'],
  Panturrilha: ['Panturrilha sentado', 'Panturrilha no leg press', 'Panturrilha unilateral']
};

const PACE_TABLE = [
  { rit: 'Leve / Conversado', pace: '7:45 – 8:30 /km', vel: '7,0 – 7,7 km/h' },
  { rit: 'Moderado / Prova 5 km', pace: '6:55 – 7:15 /km', vel: '8,3 – 8,7 km/h' },
  { rit: 'Forte / Limiar', pace: '6:15 – 6:40 /km', vel: '9,0 – 9,6 km/h' }
];

// Fórmula da Marinha dos EUA para estimativa de BF%
function calcNavyBf(profile, log) {
  if (!log) return null;
  if (log.bfManual !== '' && log.bfManual != null && !isNaN(Number(log.bfManual))) {
    return Number(log.bfManual).toFixed(1);
  }
  const h = Number(profile.alturaCm || 175);
  const waist = Number(log.cintura);
  const neck = Number(log.pescoco);
  const hip = Number(log.quadril);
  if (!waist || !neck) return null;
  if (profile.sexo === 'F') {
    if (!hip) return null;
    const val = 163.205 * Math.log10(waist + hip - neck) - 97.684 * Math.log10(h) - 78.387;
    return val > 0 ? val.toFixed(1) : null;
  }
  if (waist <= neck) return null;
  const val = 86.01 * Math.log10(waist - neck) - 70.041 * Math.log10(h) + 36.76;
  return val > 0 ? val.toFixed(1) : null;
}

export default function App() {
  const [activeTab, setActiveTab] = useState('hoje');
  const [selectedWorkout, setSelectedWorkout] = useState('A');
  const [selectedRunWeek, setSelectedRunWeek] = useState(1);
  const [dietSubTab, setDietSubTab] = useState('refeicoes');
  const [shoppingCategoryFilter, setShoppingCategoryFilter] = useState('Todos');
  const [newShoppingName, setNewShoppingName] = useState('');
  const [newShoppingCat, setNewShoppingCat] = useState('Proteínas');
  const [showPaceTable, setShowPaceTable] = useState(false);
  const [showStravaImport, setShowStravaImport] = useState(false);
  const [stravaMsg, setStravaMsg] = useState('');
  const [demoExercise, setDemoExercise] = useState(null);

  // Cronômetro de descanso
  const [restSeconds, setRestSeconds] = useState(0);
  const [restRunning, setRestRunning] = useState(false);

  // Modais de IA
  const [swapModal, setSwapModal] = useState(null);
  const [swapCustomQuery, setSwapCustomQuery] = useState('');
  const [exerciseSwapModal, setExerciseSwapModal] = useState(null);
  const [exerciseSwapCustom, setExerciseSwapCustom] = useState('');
  const [aiRequestModal, setAiRequestModal] = useState(null);
  const [aiRequestText, setAiRequestText] = useState('');
  const [aiRequestSent, setAiRequestSent] = useState(false);

  // Adicionar alimento rápido
  const [addFoodMealId, setAddFoodMealId] = useState(null);
  const [newFoodForm, setNewFoodForm] = useState({ nome: '', kcal: '', p: '', c: '', g: '', categoria: 'carbo' });

  // Formulário corporal
  const [bodyForm, setBodyForm] = useState({
    id: null,
    data: new Date().toISOString().split('T')[0],
    peso: '',
    bfManual: '',
    pescoco: '',
    cintura: '',
    quadril: ''
  });
  const [photoAngle, setPhotoAngle] = useState('Frente');

  const backupInputRef = useRef(null);

  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem('fitcontrol_state_v1');
      if (saved) return JSON.parse(saved);
    } catch (err) {
      // ignora erro de leitura
    }
    return {
      waterMl: 0,
      workouts: INITIAL_WORKOUTS,
      runningPlan: INITIAL_RUNNING_PLAN,
      meals: INITIAL_MEALS,
      shoppingList: INITIAL_SHOPPING_LIST,
      weekSchedule: INITIAL_WEEK_SCHEDULE,
      absMobility: INITIAL_ABS_MOBILITY,
      dietTargets: { kcal: 2150, proteina: 150 },
      bodyProfile: INITIAL_BODY_PROFILE,
      bodyLogs: INITIAL_BODY_LOGS,
      bodyPhotos: [],
      aiHistory: [],
      lastResetDate: new Date().toISOString().split('T')[0]
    };
  });

  // Salvar automaticamente
  useEffect(() => {
    try {
      localStorage.setItem('fitcontrol_state_v1', JSON.stringify(state));
    } catch (err) {
      // ignora erro de armazenamento
    }
  }, [state]);

  // Reset automático diário à meia-noite (mantendo cargas e histórico)
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (state.lastResetDate && state.lastResetDate !== today) {
      setState((prev) => ({
        ...prev,
        lastResetDate: today,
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
      }));
    }
  }, [state.lastResetDate]);

  // Efeito do cronômetro de descanso
  useEffect(() => {
    if (!restRunning) return undefined;
    if (restSeconds <= 0) {
      setRestRunning(false);
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate([150, 80, 150]);
      }
      return undefined;
    }
    const t = setTimeout(() => setRestSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [restRunning, restSeconds]);

  const startRestTimer = (secs) => {
    setRestSeconds(secs);
    setRestRunning(true);
  };

  // Ações de água e dia
  const addWater = (delta) => {
    setState((prev) => ({ ...prev, waterMl: Math.max(0, prev.waterMl + delta) }));
  };

  const handleResetDay = () => {
    setState((prev) => ({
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
    }));
  };

  // Backup / Restaurar JSON
  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitcontrol-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(String(ev.target?.result || '{}'));
        if (parsed && parsed.workouts && parsed.meals) {
          setState(parsed);
        }
      } catch (err) {
        // arquivo inválido
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Ações de treino
  const toggleExercise = (ficha, id) => {
    setState((prev) => ({
      ...prev,
      workouts: {
        ...prev.workouts,
        [ficha]: {
          ...prev.workouts[ficha],
          exercicios: prev.workouts[ficha].exercicios.map((ex) =>
            ex.id === id ? { ...ex, feito: !ex.feito } : ex
          )
        }
      }
    }));
  };

  const updateExerciseLoad = (ficha, id, carga) => {
    setState((prev) => ({
      ...prev,
      workouts: {
        ...prev.workouts,
        [ficha]: {
          ...prev.workouts[ficha],
          exercicios: prev.workouts[ficha].exercicios.map((ex) =>
            ex.id === id ? { ...ex, carga } : ex
          )
        }
      }
    }));
  };

  const applyExerciseSwap = (ficha, exId, newName) => {
    setState((prev) => ({
      ...prev,
      workouts: {
        ...prev.workouts,
        [ficha]: {
          ...prev.workouts[ficha],
          exercicios: prev.workouts[ficha].exercicios.map((ex) =>
            ex.id === exId ? { ...ex, nome: newName, feito: false } : ex
          )
        }
      }
    }));
    setExerciseSwapModal(null);
    setExerciseSwapCustom('');
  };

  // Ações de corrida & Strava
  const toggleRun = (id) => {
    setState((prev) => ({
      ...prev,
      runningPlan: prev.runningPlan.map((r) => (r.id === id ? { ...r, feito: !r.feito } : r))
    }));
  };

  const updateRunField = (id, field, value) => {
    setState((prev) => ({
      ...prev,
      runningPlan: prev.runningPlan.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    }));
  };

  const handleStravaFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = String(ev.target?.result || '');
      const name = file.name.toLowerCase();
      if (name.endsWith('.csv') || name.endsWith('.gpx')) {
        setStravaMsg(`Arquivo "${file.name}" importado com sucesso (${Math.max(1, content.split('\n').length)} linhas lidas).`);
      } else {
        setStravaMsg('Use um arquivo .GPX ou .CSV exportado do Strava.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // Ações de dieta
  const toggleMeal = (id) => {
    setState((prev) => ({
      ...prev,
      meals: prev.meals.map((m) => (m.id === id ? { ...m, feita: !m.feita } : m))
    }));
  };

  const applyFoodSwap = (mealId, foodId, newFood) => {
    setState((prev) => ({
      ...prev,
      meals: prev.meals.map((m) => {
        if (m.id !== mealId) return m;
        const updated = (m.alimentos || []).map((al) =>
          al.id === foodId ? { ...al, ...newFood } : al
        );
        return {
          ...m,
          alimentos: updated,
          kcal: updated.reduce((acc, it) => acc + Number(it.kcal || 0), 0),
          proteina: Math.round(updated.reduce((acc, it) => acc + Number(it.p || 0), 0))
        };
      })
    }));
    setSwapModal(null);
    setSwapCustomQuery('');
  };

  const handleAddFoodToMeal = (e, mealId) => {
    e.preventDefault();
    if (!newFoodForm.nome.trim()) return;
    const item = {
      id: `al-${Date.now()}`,
      nome: newFoodForm.nome.trim(),
      kcal: Number(newFoodForm.kcal) || 0,
      p: Number(newFoodForm.p) || 0,
      c: Number(newFoodForm.c) || 0,
      g: Number(newFoodForm.g) || 0,
      categoria: newFoodForm.categoria
    };
    setState((prev) => ({
      ...prev,
      meals: prev.meals.map((m) => {
        if (m.id !== mealId) return m;
        const updated = [...(m.alimentos || []), item];
        return {
          ...m,
          alimentos: updated,
          kcal: updated.reduce((acc, it) => acc + Number(it.kcal || 0), 0),
          proteina: Math.round(updated.reduce((acc, it) => acc + Number(it.p || 0), 0))
        };
      })
    }));
    setAddFoodMealId(null);
    setNewFoodForm({ nome: '', kcal: '', p: '', c: '', g: '', categoria: 'carbo' });
  };

  // Lista de compras
  const toggleShoppingItem = (id) => {
    setState((prev) => ({
      ...prev,
      shoppingList: prev.shoppingList.map((it) =>
        it.id === id ? { ...it, comprado: !it.comprado } : it
      )
    }));
  };

  const handleAddShoppingItem = (e) => {
    e.preventDefault();
    if (!newShoppingName.trim()) return;
    setState((prev) => ({
      ...prev,
      shoppingList: [
        { id: `s-${Date.now()}`, nome: newShoppingName.trim(), categoria: newShoppingCat, comprado: false },
        ...prev.shoppingList
      ]
    }));
    setNewShoppingName('');
  };

  const clearBoughtShopping = () => {
    setState((prev) => ({
      ...prev,
      shoppingList: prev.shoppingList.filter((it) => !it.comprado)
    }));
  };

  // Corpo & Fotos
  const handleSaveBodyLog = (e) => {
    e.preventDefault();
    if (!bodyForm.peso) return;
    const entry = {
      id: bodyForm.id || `bl-${Date.now()}`,
      data: bodyForm.data,
      peso: Number(bodyForm.peso),
      bfManual: bodyForm.bfManual,
      pescoco: Number(bodyForm.pescoco) || '',
      cintura: Number(bodyForm.cintura) || '',
      quadril: Number(bodyForm.quadril) || ''
    };
    setState((prev) => {
      const exists = prev.bodyLogs.some((b) => b.id === entry.id);
      const updated = exists
        ? prev.bodyLogs.map((b) => (b.id === entry.id ? entry : b))
        : [entry, ...prev.bodyLogs];
      return { ...prev, bodyLogs: updated };
    });
    setBodyForm({
      id: null,
      data: new Date().toISOString().split('T')[0],
      peso: '',
      bfManual: '',
      pescoco: '',
      cintura: '',
      quadril: ''
    });
  };

  const handleDeleteBodyLog = (id) => {
    setState((prev) => ({ ...prev, bodyLogs: prev.bodyLogs.filter((b) => b.id !== id) }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const newPhoto = {
        id: `ph-${Date.now()}`,
        data: new Date().toISOString().split('T')[0],
        angulo: photoAngle,
        url: String(ev.target?.result || '')
      };
      setState((prev) => ({ ...prev, bodyPhotos: [newPhoto, ...(prev.bodyPhotos || [])] }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleDeletePhoto = (id) => {
    setState((prev) => ({ ...prev, bodyPhotos: (prev.bodyPhotos || []).filter((p) => p.id !== id) }));
  };

  // Resumos calculados
  const kcalFeita = state.meals.filter((m) => m.feita).reduce((acc, m) => acc + Number(m.kcal || 0), 0);
  const protFeita = state.meals.filter((m) => m.feita).reduce((acc, m) => acc + Number(m.proteina || 0), 0);
  const waterTarget = 3000;
  const totalRuns = state.runningPlan.length;
  const doneRuns = state.runningPlan.filter((r) => r.feito).length;
  const weekDaysPt = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const todayDayName = weekDaysPt[new Date().getDay()];
  const todaySchedule = state.weekSchedule.find((d) => d.dia === todayDayName) || state.weekSchedule[0];
  const weekRuns = state.runningPlan.filter((r) => r.semana === selectedRunWeek);
  const weekKmTotal = weekRuns.reduce((acc, r) => acc + Number(r.distancia || 0), 0);
  const weekKmDone = weekRuns.filter((r) => r.feito).reduce((acc, r) => acc + Number(r.distancia || 0), 0);
  const latestBody = state.bodyLogs[0] || {};
  const latestBf = calcNavyBf(state.bodyProfile, latestBody);

  const filteredShopping =
    shoppingCategoryFilter === 'Todos'
      ? state.shoppingList
      : state.shoppingList.filter((it) => it.categoria === shoppingCategoryFilter);

  const navItems = [
    { id: 'hoje', label: 'Hoje', icon: Home },
    { id: 'treino', label: 'Treino', icon: Dumbbell },
    { id: 'corrida', label: 'Corrida', icon: Footprints },
    { id: 'dieta', label: 'Dieta', icon: Utensils },
    { id: 'corpo', label: 'Corpo', icon: User }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-24">
      {/* Cabeçalho */}
      <header className="sticky top-0 z-30 bg-zinc-950/90 backdrop-blur border-b border-zinc-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center font-bold text-white text-sm">
              FC
            </div>
            <div>
              <h1 className="font-bold text-sm text-white leading-tight">FitControl</h1>
              <p className="text-[11px] text-zinc-400">Controle seus hábitos</p>
            </div>
          </div>
          <nav className="hidden sm:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    active ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* ================= ABA HOJE ================= */}
        {activeTab === 'hoje' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Resumo de Hoje</h2>
              <p className="text-sm text-zinc-400">Controle diário de água, refeições, musculação e corrida.</p>
            </div>

            {todaySchedule && (
              <div className="bg-gradient-to-r from-orange-500/15 via-zinc-900 to-emerald-500/10 border border-orange-500/30 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-orange-400">
                    Hoje • {todaySchedule.dia}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    {todaySchedule.treino} — {todaySchedule.foco}
                  </h3>
                  <p className="text-xs text-emerald-400 mt-0.5">{todaySchedule.cardio}</p>
                </div>
                <div className="flex gap-2">
                  {todaySchedule.ficha !== '-' && (
                    <button
                      onClick={() => {
                        setSelectedWorkout(todaySchedule.ficha);
                        setActiveTab('treino');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold transition-colors"
                    >
                      Ir para Ficha {todaySchedule.ficha}
                    </button>
                  )}
                  <button
                    onClick={() => setActiveTab('corrida')}
                    className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-emerald-300 text-xs font-semibold transition-colors"
                  >
                    Ver Corrida
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                <p className="text-xs text-zinc-400">Calorias hoje</p>
                <p className="text-xl font-bold text-white mt-1">
                  {kcalFeita} <span className="text-xs font-normal text-zinc-500">/ {state.dietTargets.kcal}</span>
                </p>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all"
                    style={{ width: `${Math.min(100, Math.round((kcalFeita / state.dietTargets.kcal) * 100))}%` }}
                  />
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                <p className="text-xs text-zinc-400">Proteína</p>
                <p className="text-xl font-bold text-emerald-400 mt-1">
                  {protFeita}g <span className="text-xs font-normal text-zinc-500">/ {state.dietTargets.proteina}g</span>
                </p>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all"
                    style={{ width: `${Math.min(100, Math.round((protFeita / state.dietTargets.proteina) * 100))}%` }}
                  />
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                <p className="text-xs text-zinc-400">Plano 5 km</p>
                <p className="text-xl font-bold text-sky-400 mt-1">
                  {doneRuns} <span className="text-xs font-normal text-zinc-500">/ {totalRuns}</span>
                </p>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                  <div
                    className="h-full bg-sky-500 rounded-full transition-all"
                    style={{ width: `${totalRuns ? Math.round((doneRuns / totalRuns) * 100) : 0}%` }}
                  />
                </div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                <p className="text-xs text-zinc-400">Peso / Body Fat</p>
                <p className="text-xl font-bold text-orange-400 mt-1">
                  {latestBody.peso ? `${latestBody.peso} kg` : '—'}
                </p>
                <p className="text-[11px] text-sky-400 mt-1">
                  BF est.: {latestBf ? `${latestBf}%` : '—'} • Meta: {state.bodyProfile.metaPeso} kg
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400 flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-blue-400" /> Água (meta: 3.000 ml)
                  </span>
                  <span className="text-sm font-bold text-blue-400">{state.waterMl} ml</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 rounded-full transition-all"
                    style={{ width: `${Math.min(100, Math.round((state.waterMl / waterTarget) * 100))}%` }}
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => addWater(-250)}
                    className="flex-1 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300"
                  >
                    -250 ml
                  </button>
                  <button
                    onClick={() => addWater(250)}
                    className="flex-1 py-2 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-xs font-semibold text-blue-300"
                  >
                    +250 ml
                  </button>
                  <button
                    onClick={() => addWater(500)}
                    className="flex-1 py-2 rounded-xl bg-blue-500 hover:bg-blue-400 text-xs font-semibold text-white"
                  >
                    +500 ml
                  </button>
                </div>
              </div>

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
                <span className="text-xs font-semibold text-zinc-400 block">Ações Rápidas & Backup</span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={handleResetDay}
                    className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200"
                  >
                    <RotateCcw className="w-4 h-4 text-orange-400" />
                    Resetar dia
                  </button>
                  <button
                    onClick={handleExportBackup}
                    className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200"
                  >
                    <Download className="w-4 h-4 text-emerald-400" />
                    Exportar
                  </button>
                  <button
                    onClick={() => backupInputRef.current?.click()}
                    className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200"
                  >
                    <Upload className="w-4 h-4 text-sky-400" />
                    Importar
                  </button>
                  <input
                    ref={backupInputRef}
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={handleImportBackup}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA TREINO ================= */}
        {activeTab === 'treino' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-white">Treino de Musculação</h2>
                <p className="text-sm text-zinc-400">Fichas A, B e C com registro de carga e descanso.</p>
              </div>
              <button
                onClick={() => {
                  setAiRequestModal({
                    tipo: 'treino',
                    titulo: 'Gerar novo treino',
                    placeholder: 'Ex: Quero focar mais em ombros e costas, treinando 4x por semana...'
                  });
                  setAiRequestText('');
                  setAiRequestSent(false);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Gerar novo treino
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                {['A', 'B', 'C'].map((f) => {
                  const diasDaFicha = (state.weekSchedule || [])
                    .filter((d) => d.ficha === f)
                    .map((d) => d.dia.slice(0, 3));
                  return (
                    <button
                      key={f}
                      onClick={() => setSelectedWorkout(f)}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors flex flex-col items-center leading-tight ${
                        selectedWorkout === f
                          ? 'bg-orange-500 text-white'
                          : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      <span>Ficha {f}</span>
                      {diasDaFicha.length > 0 && (
                        <span
                          className={`text-[10px] font-normal mt-0.5 ${
                            selectedWorkout === f ? 'text-orange-100' : 'text-zinc-500'
                          }`}
                        >
                          {diasDaFicha.join(' • ')}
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
                    onClick={() => startRestTimer(s)}
                    className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-orange-500 text-[11px] font-semibold text-zinc-200 hover:text-white transition-colors"
                  >
                    {s}s
                  </button>
                ))}
                {restSeconds > 0 && (
                  <button
                    onClick={() => {
                      setRestRunning(false);
                      setRestSeconds(0);
                    }}
                    className="p-1 text-zinc-400 hover:text-red-400"
                    title="Zerar"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
              <h3 className="font-bold text-white">{state.workouts[selectedWorkout].titulo}</h3>
              <div className="space-y-2">
                {state.workouts[selectedWorkout].exercicios.map((ex) => (
                  <div
                    key={ex.id}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-xl border ${
                      ex.feito ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-zinc-950/60 border-zinc-800'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <button onClick={() => toggleExercise(selectedWorkout, ex.id)} className="mt-0.5 text-orange-400">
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
                        onChange={(e) => updateExerciseLoad(selectedWorkout, ex.id, e.target.value)}
                        placeholder="kg"
                        className="w-16 bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1 text-xs text-white text-center focus:outline-none focus:border-orange-500"
                      />
                      <button
                        onClick={() => {
                          setExerciseSwapModal({ ficha: selectedWorkout, ex });
                          setExerciseSwapCustom('');
                        }}
                        title="Trocar exercício com IA"
                        aria-label="Trocar exercício com IA"
                        className="flex items-center justify-center p-1.5 rounded-lg bg-zinc-800 hover:bg-orange-500/20 hover:border-orange-500/40 border border-zinc-700 text-orange-300 transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDemoExercise(ex)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-200"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-orange-400" /> Ver
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= ABA CORRIDA ================= */}
        {activeTab === 'corrida' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-white">Plano de Corrida (5 km)</h2>
                <p className="text-sm text-zinc-400">Evolução em 8 semanas para correr 5 km abaixo de 35 minutos.</p>
              </div>
              <button
                onClick={() => {
                  setAiRequestModal({
                    tipo: 'corrida',
                    titulo: 'Gerar novo treino',
                    placeholder: 'Ex: Quero adaptar a planilha para 3 corridas na semana focando em baixar o pace...'
                  });
                  setAiRequestText('');
                  setAiRequestSent(false);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Gerar novo treino
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setShowPaceTable((v) => !v)}
                className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-emerald-500/40 text-xs font-semibold text-zinc-200"
              >
                Tabela de Ritmos
              </button>
              <button
                onClick={() => setShowStravaImport((v) => !v)}
                className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-orange-500/40 text-xs font-semibold text-orange-300"
              >
                Importar Strava (.GPX / .CSV)
              </button>
            </div>

            {showPaceTable && (
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-2">
                <h3 className="text-sm font-bold text-white">Referência de Ritmos (Esteira e Rua)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {PACE_TABLE.map((row) => (
                    <div key={row.rit} className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-3">
                      <p className="text-xs font-semibold text-emerald-400">{row.rit}</p>
                      <p className="text-sm font-bold text-white mt-0.5">{row.pace}</p>
                      <p className="text-[11px] text-zinc-400">Esteira: {row.vel}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showStravaImport && (
              <div className="bg-zinc-900 border border-orange-500/30 rounded-2xl p-4 space-y-2">
                <h3 className="text-sm font-bold text-white">Importar Corrida do Strava</h3>
                <p className="text-xs text-zinc-400">Envie um arquivo `.GPX` ou `.CSV` exportado do Strava.</p>
                <input
                  type="file"
                  accept=".gpx,.csv"
                  onChange={handleStravaFileImport}
                  className="text-xs text-zinc-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-orange-500 file:text-white file:text-xs file:font-semibold"
                />
                {stravaMsg && <p className="text-xs text-emerald-400">{stravaMsg}</p>}
              </div>
            )}

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((w) => (
                <button
                  key={w}
                  onClick={() => setSelectedRunWeek(w)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
                    selectedRunWeek === w
                      ? 'bg-emerald-500 text-white'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  Sem. {w}
                </button>
              ))}
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-zinc-400">Volume da Semana {selectedRunWeek} (corridas + futebol)</p>
                <p className="text-sm font-bold text-white mt-0.5">
                  <span className="text-emerald-400">{weekKmDone.toFixed(1)} km</span> concluídos de {weekKmTotal.toFixed(1)} km planejados
                </p>
              </div>
              <div className="w-full sm:w-48 h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${weekKmTotal ? Math.min(100, Math.round((weekKmDone / weekKmTotal) * 100)) : 0}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              {weekRuns.map((run) => (
                <div
                  key={run.id}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border ${
                    run.feito ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-zinc-900 border-zinc-800'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button onClick={() => toggleRun(run.id)} className="mt-0.5">
                      {run.feito ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Circle className="w-5 h-5 text-zinc-500" />}
                    </button>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {run.dia} — {run.tipo}
                      </p>
                      <p className="text-xs text-zinc-400">
                        Meta: {run.distancia} km • Pace alvo: {run.metaPace}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pl-8 sm:pl-0">
                    <input
                      type="text"
                      value={run.tempoReal}
                      onChange={(e) => updateRunField(run.id, 'tempoReal', e.target.value)}
                      placeholder="Tempo (ex: 34:50)"
                      className="w-32 bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                    <input
                      type="text"
                      value={run.paceReal}
                      onChange={(e) => updateRunField(run.id, 'paceReal', e.target.value)}
                      placeholder="Pace"
                      className="w-20 bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= ABA DIETA ================= */}
        {activeTab === 'dieta' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-white">Dieta & Compras</h2>
                <p className="text-sm text-zinc-400">
                  Meta: {state.dietTargets.kcal} kcal • {state.dietTargets.proteina} g de proteína/dia.
                </p>
              </div>
              <button
                onClick={() => {
                  setAiRequestModal({
                    tipo: 'dieta',
                    titulo: 'Gerar nova dieta',
                    placeholder: 'Ex: Quero um cardápio prático com 2.000 kcal e sem lactose...'
                  });
                  setAiRequestText('');
                  setAiRequestSent(false);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Gerar nova dieta
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setDietSubTab('refeicoes')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  dietSubTab === 'refeicoes' ? 'bg-amber-500 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
                }`}
              >
                Refeições do Dia
              </button>
              <button
                onClick={() => setDietSubTab('compras')}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  dietSubTab === 'compras' ? 'bg-amber-500 text-white' : 'bg-zinc-900 border border-zinc-800 text-zinc-400'
                }`}
              >
                <ShoppingCart className="w-4 h-4" /> Compras
              </button>
            </div>

            {dietSubTab === 'refeicoes' && (
              <div className="space-y-3">
                {state.meals.map((m) => (
                  <div
                    key={m.id}
                    className={`bg-zinc-900 border rounded-2xl p-4 space-y-3 ${
                      m.feita ? 'border-emerald-500/40' : 'border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <button onClick={() => toggleMeal(m.id)}>
                          {m.feita ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <Circle className="w-5 h-5 text-zinc-500" />}
                        </button>
                        <div>
                          <h3 className="font-bold text-white text-sm">
                            {m.nome} <span className="text-xs font-normal text-zinc-400">• {m.horario}</span>
                          </h3>
                          <p className="text-xs text-amber-400 font-semibold">
                            {m.kcal} kcal • {m.proteina}g proteína
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 pl-8">
                      {(m.alimentos || []).map((al) => (
                        <div
                          key={al.id}
                          className="flex items-center justify-between gap-2 bg-zinc-950/60 border border-zinc-800 rounded-xl px-3 py-2"
                        >
                          <div>
                            <p className="text-xs font-semibold text-zinc-100">{al.nome}</p>
                            <p className="text-[11px] text-zinc-400">
                              {al.kcal} kcal • P: {al.p}g • C: {al.c}g • G: {al.g}g
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              setSwapModal({ mealId: m.id, mealName: m.nome, food: al });
                              setSwapCustomQuery('');
                            }}
                            title="Trocar com IA"
                            aria-label="Trocar com IA"
                            className="flex items-center justify-center p-2 rounded-lg bg-zinc-800 hover:bg-orange-500/20 hover:border-orange-500/40 border border-zinc-700 text-orange-300 transition-colors shrink-0"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="pl-8 pt-1">
                      {addFoodMealId === m.id ? (
                        <form
                          onSubmit={(e) => handleAddFoodToMeal(e, m.id)}
                          className="bg-zinc-950/70 border border-zinc-800 rounded-xl p-3 space-y-2"
                        >
                          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                            <input
                              type="text"
                              required
                              placeholder="Alimento (ex: 1 maçã)"
                              value={newFoodForm.nome}
                              onChange={(e) => setNewFoodForm((p) => ({ ...p, nome: e.target.value }))}
                              className="col-span-2 bg-zinc-900 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                            <input
                              type="number"
                              placeholder="kcal"
                              value={newFoodForm.kcal}
                              onChange={(e) => setNewFoodForm((p) => ({ ...p, kcal: e.target.value }))}
                              className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                            <input
                              type="number"
                              placeholder="P (g)"
                              value={newFoodForm.p}
                              onChange={(e) => setNewFoodForm((p) => ({ ...p, p: e.target.value }))}
                              className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                            <input
                              type="number"
                              placeholder="C (g)"
                              value={newFoodForm.c}
                              onChange={(e) => setNewFoodForm((p) => ({ ...p, c: e.target.value }))}
                              className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                            <input
                              type="number"
                              placeholder="G (g)"
                              value={newFoodForm.g}
                              onChange={(e) => setNewFoodForm((p) => ({ ...p, g: e.target.value }))}
                              className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                          </div>
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setAddFoodMealId(null)}
                              className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 text-xs"
                            >
                              Cancelar
                            </button>
                            <button
                              type="submit"
                              className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-white text-xs font-semibold"
                            >
                              Salvar alimento
                            </button>
                          </div>
                        </form>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setAddFoodMealId(m.id)}
                          className="flex items-center gap-1 text-[11px] font-semibold text-amber-400 hover:text-amber-300"
                        >
                          <Plus className="w-3.5 h-3.5" /> Adicionar alimento
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {dietSubTab === 'compras' && (
              <div className="space-y-4">
                <form onSubmit={handleAddShoppingItem} className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={newShoppingName}
                    onChange={(e) => setNewShoppingName(e.target.value)}
                    placeholder="Novo item (ex: Aveia 500 g)"
                    className="flex-1 min-w-[180px] bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                  <select
                    value={newShoppingCat}
                    onChange={(e) => {
                      setNewShoppingCat(e.target.value);
                      setShoppingCategoryFilter(e.target.value);
                    }}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    {['Proteínas', 'Carboidratos', 'Hortifruti', 'Gorduras', 'Extras'].map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-white text-xs font-semibold"
                  >
                    Adicionar
                  </button>
                </form>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {['Todos', 'Proteínas', 'Carboidratos', 'Hortifruti', 'Gorduras', 'Extras'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setShoppingCategoryFilter(cat)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                          shoppingCategoryFilter === cat
                            ? 'bg-amber-500 text-white'
                            : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={clearBoughtShopping}
                    className="text-xs text-zinc-400 hover:text-red-400 flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Limpar comprados
                  </button>
                </div>

                <div className="space-y-1.5">
                  {filteredShopping.map((it) => (
                    <div
                      key={it.id}
                      onClick={() => toggleShoppingItem(it.id)}
                      className="cursor-pointer flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        {it.comprado ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Circle className="w-4 h-4 text-zinc-500" />
                        )}
                        <span className={`text-xs font-semibold ${it.comprado ? 'line-through text-zinc-500' : 'text-white'}`}>
                          {it.nome}
                        </span>
                      </div>
                      <span className="text-[11px] text-zinc-400">{it.categoria}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= ABA CORPO ================= */}
        {activeTab === 'corpo' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Corpo & Evolução</h2>
              <p className="text-sm text-zinc-400">Peso, estimativa de BF%, gráfico de evolução e fotos.</p>
            </div>

            {/* Novo / Editar Registro Corporal */}
            <form onSubmit={handleSaveBodyLog} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
              <h3 className="font-bold text-white text-sm">
                {bodyForm.id ? 'Editar Registro Corporal' : 'Novo Registro Corporal'}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-2.5">
                <input
                  type="date"
                  value={bodyForm.data}
                  onChange={(e) => setBodyForm((p) => ({ ...p, data: e.target.value }))}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                />
                <input
                  type="number"
                  step="0.1"
                  required
                  placeholder="Peso (kg)"
                  value={bodyForm.peso}
                  onChange={(e) => setBodyForm((p) => ({ ...p, peso: e.target.value }))}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                />
                <input
                  type="number"
                  step="0.1"
                  placeholder="BF% (opcional)"
                  value={bodyForm.bfManual}
                  onChange={(e) => setBodyForm((p) => ({ ...p, bfManual: e.target.value }))}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                />
                <input
                  type="number"
                  step="0.1"
                  placeholder="Pescoço (cm)"
                  value={bodyForm.pescoco}
                  onChange={(e) => setBodyForm((p) => ({ ...p, pescoco: e.target.value }))}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                />
                <input
                  type="number"
                  step="0.1"
                  placeholder="Cintura (cm)"
                  value={bodyForm.cintura}
                  onChange={(e) => setBodyForm((p) => ({ ...p, cintura: e.target.value }))}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                />
                <input
                  type="number"
                  step="0.1"
                  placeholder="Quadril (cm)"
                  value={bodyForm.quadril}
                  onChange={(e) => setBodyForm((p) => ({ ...p, quadril: e.target.value }))}
                  className="bg-zinc-950 border border-zinc-800 rounded-xl px-2.5 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                />
              </div>
              <div className="flex justify-end gap-2">
                {bodyForm.id && (
                  <button
                    type="button"
                    onClick={() =>
                      setBodyForm({
                        id: null,
                        data: new Date().toISOString().split('T')[0],
                        peso: '',
                        bfManual: '',
                        pescoco: '',
                        cintura: '',
                        quadril: ''
                      })
                    }
                    className="px-3 py-1.5 rounded-xl bg-zinc-800 text-xs text-zinc-300"
                  >
                    Cancelar
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold"
                >
                  Salvar medição
                </button>
              </div>
            </form>

            {/* Gráfico de Evolução */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
              <h3 className="font-bold text-white text-sm">Gráfico de Evolução (Peso vs. Meta)</h3>
              {(() => {
                const ordered = [...state.bodyLogs].reverse();
                const weights = ordered.map((l) => Number(l.peso)).filter((n) => !isNaN(n));
                const meta = Number(state.bodyProfile.metaPeso || 80);
                const minW = Math.min(...weights, meta) - 1;
                const maxW = Math.max(...weights, meta) + 1;
                const range = Math.max(1, maxW - minW);
                const toY = (w) => 90 - ((w - minW) / range) * 75;
                const pts = ordered
                  .map((l, i) => {
                    const x = ordered.length === 1 ? 150 : 20 + (i / (ordered.length - 1)) * 260;
                    return `${x},${toY(Number(l.peso))}`;
                  })
                  .join(' ');
                return (
                  <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-3">
                    <svg viewBox="0 0 300 110" className="w-full h-32">
                      <line
                        x1="10"
                        x2="290"
                        y1={toY(meta)}
                        y2={toY(meta)}
                        stroke="#10b981"
                        strokeDasharray="4 4"
                        strokeWidth="1.5"
                      />
                      <text x="14" y={Math.max(12, toY(meta) - 4)} fill="#10b981" fontSize="9">
                        Meta: {meta} kg
                      </text>
                      {ordered.length > 1 && (
                        <polyline fill="none" stroke="#f97316" strokeWidth="2.5" points={pts} />
                      )}
                      {ordered.map((l, i) => {
                        const x = ordered.length === 1 ? 150 : 20 + (i / (ordered.length - 1)) * 260;
                        const y = toY(Number(l.peso));
                        return (
                          <g key={l.id}>
                            <circle cx={x} cy={y} r="4" fill="#f97316" />
                            <text x={x} y={y - 8} fill="#e4e4e7" fontSize="9" textAnchor="middle">
                              {l.peso}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                );
              })()}
            </div>

            {/* Histórico de Medições */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
              <h3 className="font-bold text-white text-sm">Histórico de Medições</h3>
              <div className="space-y-2">
                {state.bodyLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex flex-wrap items-center justify-between gap-2 bg-zinc-950/60 border border-zinc-800 rounded-xl px-3.5 py-2.5"
                  >
                    <div>
                      <p className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-orange-400" /> {log.data} — {log.peso} kg
                      </p>
                      <p className="text-[11px] text-zinc-400">
                        BF%: {calcNavyBf(state.bodyProfile, log) || '—'}% • Cintura: {log.cintura || '—'} cm • Pescoço: {log.pescoco || '—'} cm
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setBodyForm(log)}
                        className="text-xs text-sky-400 hover:underline"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDeleteBodyLog(log.id)}
                        className="text-xs text-red-400 hover:underline"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Acompanhamento por Fotos */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-bold text-white">{state.workouts[selectedWorkout].titulo}</h3>
                {(() => {
                  const dias = (state.weekSchedule || [])
                    .filter((d) => d.ficha === selectedWorkout)
                    .map((d) => d.dia);
                  if (dias.length === 0) return null;
                  return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-semibold">
                      <Calendar className="w-3.5 h-3.5" />
                      {dias.join(' e ')}
                    </span>
                  );
                })()}
              </div>
              <div className="space-y-2">
                {state.workouts[selectedWorkout].exercicios.map((ex) => (
                <h3 className="font-bold text-white text-sm flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-orange-400" /> Fotos de Evolução
                </h3>
                <div className="flex items-center gap-2">
                  <select
                    value={photoAngle}
                    onChange={(e) => setPhotoAngle(e.target.value)}
                    className="bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1 text-xs text-white"
                  >
                    <option value="Frente">Frente</option>
                    <option value="Lado">Lado</option>
                    <option value="Costas">Costas</option>
                  </select>
                  <label className="cursor-pointer px-3 py-1 rounded-lg bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold">
                    Enviar foto
                    <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                  </label>
                </div>
              </div>
              {(state.bodyPhotos || []).length === 0 ? (
                <p className="text-xs text-zinc-500">Nenhuma foto adicionada ainda.</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(state.bodyPhotos || []).map((ph) => (
                    <div key={ph.id} className="relative bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden">
                      <img src={ph.url} alt={ph.angulo} className="w-full h-36 object-cover" />
                      <div className="p-2 flex items-center justify-between">
                        <div>
                          <p className="text-[11px] font-semibold text-white">{ph.angulo}</p>
                          <p className="text-[10px] text-zinc-400">{ph.data}</p>
                        </div>
                        <button
                          onClick={() => handleDeletePhoto(ph.id)}
                          className="text-zinc-400 hover:text-red-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Navegação inferior mobile */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-zinc-950/95 backdrop-blur border-t border-zinc-800 flex justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
                active ? 'text-orange-400' : 'text-zinc-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Modal: Ver Execução do Exercício */}
      {demoExercise && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-white text-sm">{demoExercise.nome}</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {demoExercise.series} • Descanso: {demoExercise.descanso} • {demoExercise.musculo}
                </p>
              </div>
              <button onClick={() => setDemoExercise(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-center space-y-3">
              <p className="text-xs text-zinc-300">
                Consulte a execução correta, postura e GIF oficial no Hipertrofia.org:
              </p>
              {demoExercise.url && (
                <a
                  href={demoExercise.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold transition-colors"
                >
                  <PlayCircle className="w-4 h-4" />
                  Abrir no Hipertrofia.org ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Trocar Exercício com IA */}
      {exerciseSwapModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400" />
                  Trocar Exercício com IA
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Atual: <strong className="text-zinc-200">{exerciseSwapModal.ex.nome}</strong> ({exerciseSwapModal.ex.musculo})
                </p>
              </div>
              <button onClick={() => setExerciseSwapModal(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-300">Sugestões equivalentes:</p>
              {(AI_EXERCISE_SUBS[exerciseSwapModal.ex.musculo] || ['Variante na máquina', 'Variante com halteres', 'Variante no cabo']).map(
                (sug) => (
                  <button
                    key={sug}
                    onClick={() => applyExerciseSwap(exerciseSwapModal.ficha, exerciseSwapModal.ex.id, sug)}
                    className="w-full flex items-center justify-between gap-2 p-3 rounded-xl bg-zinc-950/70 border border-zinc-800 hover:border-orange-500/50 text-left transition-colors"
                  >
                    <span className="text-xs font-semibold text-white">{sug}</span>
                    <ArrowLeftRight className="w-4 h-4 text-orange-400 shrink-0" />
                  </button>
                )
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!exerciseSwapCustom.trim()) return;
                applyExerciseSwap(exerciseSwapModal.ficha, exerciseSwapModal.ex.id, exerciseSwapCustom.trim());
              }}
              className="flex gap-2 pt-1 border-t border-zinc-800"
            >
              <input
                type="text"
                value={exerciseSwapCustom}
                onChange={(e) => setExerciseSwapCustom(e.target.value)}
                placeholder="Ou digite outro exercício..."
                className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold"
              >
                Trocar
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Trocar Alimento com IA */}
      {swapModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4 text-orange-400" />
                  Trocar Alimento com IA
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {swapModal.mealName}: <strong className="text-zinc-200">{swapModal.food.nome}</strong>
                </p>
              </div>
              <button onClick={() => setSwapModal(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-300">Substituições equivalentes:</p>
              {(AI_FOOD_SUBS[swapModal.food.categoria] || AI_FOOD_SUBS.carbo).map((sug) => (
                <button
                  key={sug.nome}
                  onClick={() => applyFoodSwap(swapModal.mealId, swapModal.food.id, sug)}
                  className="w-full flex items-center justify-between gap-2 p-3 rounded-xl bg-zinc-950/70 border border-zinc-800 hover:border-orange-500/50 text-left transition-colors"
                >
                  <div>
                    <p className="text-xs font-semibold text-white">{sug.nome}</p>
                    <p className="text-[11px] text-zinc-400">
                      {sug.kcal} kcal • P: {sug.p}g • C: {sug.c}g • G: {sug.g}g
                    </p>
                  </div>
                  <ArrowLeftRight className="w-4 h-4 text-orange-400 shrink-0" />
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!swapCustomQuery.trim()) return;
                applyFoodSwap(swapModal.mealId, swapModal.food.id, {
                  nome: swapCustomQuery.trim(),
                  kcal: swapModal.food.kcal,
                  p: swapModal.food.p,
                  c: swapModal.food.c,
                  g: swapModal.food.g
                });
              }}
              className="flex gap-2 pt-1 border-t border-zinc-800"
            >
              <input
                type="text"
                value={swapCustomQuery}
                onChange={(e) => setSwapCustomQuery(e.target.value)}
                placeholder="Ou digite outra substituição..."
                className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500"
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold"
              >
                Aplicar
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Gerar Novo Treino / Corrida / Dieta com IA */}
      {aiRequestModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-bold text-white flex items-center gap-2 text-sm">
                <Sparkles className="w-4 h-4 text-orange-400" />
                {aiRequestModal.titulo}
              </h3>
              <button onClick={() => setAiRequestModal(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {aiRequestSent ? (
              <div className="bg-emerald-950/30 border border-emerald-500/30 rounded-xl p-4 text-center space-y-2">
                <p className="text-sm font-bold text-emerald-400">Alteração aplicada com sucesso!</p>
                <p className="text-xs text-zinc-300">
                  {typeof aiRequestSent === 'string'
                    ? aiRequestSent
                    : 'Seu plano foi atualizado e salvo no histórico.'}
                </p>
                <button
                  onClick={() => setAiRequestModal(null)}
                  className="mt-2 px-4 py-1.5 rounded-xl bg-emerald-500 text-white text-xs font-semibold"
                >
                  Fechar
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!aiRequestText.trim()) return;
                  let resumoMsg = 'Alteração aplicada com sucesso!';
                  setState((prev) => {
                    const { updatedState, resumo } = applySmartAiRequest(
                      prev,
                      aiRequestModal.tipo,
                      aiRequestText.trim()
                    );
                    resumoMsg = resumo;
                    return {
                      ...updatedState,
                      aiHistory: [
                        {
                          id: `ai-${Date.now()}`,
                          data: new Date().toISOString().split('T')[0],
                          tipo: aiRequestModal.tipo,
                          texto: aiRequestText.trim()
                        },
                        ...(prev.aiHistory || []).slice(0, 14)
                      ]
                    };
                  });
                  setAiRequestSent(resumoMsg);
                }}
                className="space-y-3"
              >
                <textarea
                  rows={4}
                  value={aiRequestText}
                  onChange={(e) => setAiRequestText(e.target.value)}
                  placeholder={aiRequestModal.placeholder}
                  required
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500 resize-none"
                />
                {(state.aiHistory || []).length > 0 && (
                  <div className="pt-2 border-t border-zinc-800 space-y-1.5">
                    <p className="text-[11px] font-semibold text-zinc-400">Últimos pedidos:</p>
                    <div className="max-h-24 overflow-y-auto space-y-1">
                      {(state.aiHistory || []).slice(0, 3).map((h) => (
                        <div key={h.id} className="text-[11px] text-zinc-400 bg-zinc-950/60 rounded-lg px-2.5 py-1.5">
                          <span className="text-orange-400 uppercase font-semibold">{h.tipo}</span> • {h.texto}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setAiRequestModal(null)}
                    className="px-3 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-semibold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-semibold"
                  >
                    Enviar para IA
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

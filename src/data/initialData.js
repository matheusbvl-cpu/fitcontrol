export const STORAGE_KEY = 'fitcontrol_state_empty_v1';

export const INITIAL_WORKOUTS = {
  A: { titulo: 'Ficha A', exercicios: [] },
  B: { titulo: 'Ficha B', exercicios: [] },
  C: { titulo: 'Ficha C', exercicios: [] }
};

export const INITIAL_WEEK_SCHEDULE = [
  { dia: 'Segunda', treino: '', foco: '', ficha: '-', cardio: '' },
  { dia: 'Terça', treino: '', foco: '', ficha: '-', cardio: '' },
  { dia: 'Quarta', treino: '', foco: '', ficha: '-', cardio: '' },
  { dia: 'Quinta', treino: '', foco: '', ficha: '-', cardio: '' },
  { dia: 'Sexta', treino: '', foco: '', ficha: '-', cardio: '' },
  { dia: 'Sábado', treino: '', foco: '', ficha: '-', cardio: '' },
  { dia: 'Domingo', treino: '', foco: '', ficha: '-', cardio: '' }
];

export const INITIAL_RUNNING_PLAN = [];
export const INITIAL_MEALS = [];
export const INITIAL_SHOPPING_LIST = [];
export const INITIAL_ABS_MOBILITY = [];

export const INITIAL_BODY_PROFILE = {
  sexo: 'M',
  alturaCm: '',
  idade: '',
  metaPeso: '',
  metaBf: ''
};

export const INITIAL_BODY_LOGS = [];

export const AI_FOOD_SUBS = {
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

export const AI_EXERCISE_SUBS = {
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

export const PACE_TABLE = [
  { rit: 'Leve / Conversado', pace: '7:45 – 8:30 /km', vel: '7,0 – 7,7 km/h' },
  { rit: 'Moderado / Prova 5 km', pace: '6:55 – 7:15 /km', vel: '8,3 – 8,7 km/h' },
  { rit: 'Forte / Limiar', pace: '6:15 – 6:40 /km', vel: '9,0 – 9,6 km/h' }
];

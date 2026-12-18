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
  pesoKg: '',
  alturaCm: '',
  idade: '',
  nivelAtividade: 'moderado',
  objetivo: 'recomposicao',
  metaPeso: '',
  metaBf: '',
  onboardingCompleted: false
};

export const INITIAL_BODY_LOGS = [];

// refeicoes: ['cafe', 'lanche', 'principal', 'ceia']
export const FOOD_CATALOG = [
  // ===== PROTEÍNAS DE REFEIÇÃO PRINCIPAL (ALMOÇO / JANTAR) =====
  { id: 'cat-frango', nome: 'Peito de frango grelhado', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 165, p: 31, c: 0, g: 3.6, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'baixo_custo', 'sem_carne_vermelha'] },
  { id: 'cat-tilapia', nome: 'Filé de tilápia grelhado', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 128, p: 26, c: 0, g: 2.7, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'sem_carne_vermelha', 'peixe'] },
  { id: 'cat-salmao', nome: 'Salmão grelhado', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 208, p: 20, c: 0, g: 13.4, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'sem_carne_vermelha', 'peixe'] },
  { id: 'cat-patinho', nome: 'Patinho moído magro', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 175, p: 29, c: 0, g: 6, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'carne_vermelha'] },
  { id: 'cat-alcatra', nome: 'Alcatra magra grelhada', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 192, p: 30, c: 0, g: 7.5, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'carne_vermelha'] },
  { id: 'cat-atum', nome: 'Atum ao natural (escorrido)', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 116, p: 25.5, c: 0, g: 0.8, refeicoes: ['principal', 'lanche'], tags: ['sem_lactose', 'gluten_free', 'sem_carne_vermelha', 'peixe', 'baixo_custo'] },
  { id: 'cat-sardinha', nome: 'Sardinha assada / ao natural', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 185, p: 24, c: 0, g: 9.5, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'sem_carne_vermelha', 'peixe', 'baixo_custo'] },
  { id: 'cat-lombo', nome: 'Lombo suíno magro grelhado', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 180, p: 28, c: 0, g: 7, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'sem_carne_vermelha', 'baixo_custo'] },
  { id: 'cat-tofu', nome: 'Tofu firme grelhado', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 110, p: 12, c: 2.5, g: 6, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'sem_carne_vermelha'] },
  { id: 'cat-grao-bico', nome: 'Grão-de-bico cozido', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 164, p: 8.9, c: 27.4, g: 2.6, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'sem_carne_vermelha', 'baixo_custo'] },
  { id: 'cat-lentilha', nome: 'Lentilha cozida', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 116, p: 9, c: 20, g: 0.4, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'sem_carne_vermelha', 'baixo_custo'] },

  // ===== PROTEÍNAS DE CAFÉ / LANCHE / CEIA =====
  { id: 'cat-ovo', nome: 'Ovos inteiros mexidos', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 148, p: 12.6, c: 1.1, g: 10, refeicoes: ['cafe', 'lanche', 'ceia', 'principal'], tags: ['gluten_free', 'vegetariano', 'baixo_custo', 'sem_carne_vermelha'] },
  { id: 'cat-claras', nome: 'Claras de ovo mexidas', categoria: 'proteina', unidade: 'g', baseQtd: 120, kcal: 62, p: 13, c: 0.9, g: 0.2, refeicoes: ['cafe', 'ceia'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'baixo_custo', 'sem_carne_vermelha'] },
  { id: 'cat-whey', nome: 'Whey protein concentrado', categoria: 'proteina', unidade: 'g', baseQtd: 30, kcal: 120, p: 24, c: 3, g: 1.5, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['gluten_free', 'vegetariano', 'sem_carne_vermelha', 'laticinio'] },
  { id: 'cat-prot-veg', nome: 'Proteína vegetal isolada', categoria: 'proteina', unidade: 'g', baseQtd: 30, kcal: 115, p: 24, c: 2, g: 1.2, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'sem_carne_vermelha'] },
  { id: 'cat-iogurte', nome: 'Iogurte natural integral', categoria: 'proteina', unidade: 'g', baseQtd: 150, kcal: 102, p: 6.5, c: 8.5, g: 4.5, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['gluten_free', 'vegetariano', 'sem_carne_vermelha', 'laticinio'] },
  { id: 'cat-iogurte-grego', nome: 'Iogurte grego natural sem açúcar', categoria: 'proteina', unidade: 'g', baseQtd: 150, kcal: 135, p: 14, c: 6, g: 5, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['gluten_free', 'vegetariano', 'sem_carne_vermelha', 'laticinio'] },
  { id: 'cat-cottage', nome: 'Queijo cottage', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 98, p: 11, c: 3.4, g: 4.3, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['gluten_free', 'vegetariano', 'sem_carne_vermelha', 'laticinio'] },
  { id: 'cat-ricota', nome: 'Ricota fresca', categoria: 'proteina', unidade: 'g', baseQtd: 100, kcal: 140, p: 11, c: 3, g: 9, refeicoes: ['cafe', 'lanche'], tags: ['gluten_free', 'vegetariano', 'sem_carne_vermelha', 'laticinio'] },

  // ===== CARBOIDRATOS DE REFEIÇÃO PRINCIPAL =====
  { id: 'cat-arroz-int', nome: 'Arroz integral cozido', categoria: 'carbo', unidade: 'g', baseQtd: 100, kcal: 124, p: 2.6, c: 25.8, g: 1, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-arroz-branco', nome: 'Arroz branco cozido', categoria: 'carbo', unidade: 'g', baseQtd: 100, kcal: 130, p: 2.7, c: 28.2, g: 0.3, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-batata-doce', nome: 'Batata-doce cozida', categoria: 'carbo', unidade: 'g', baseQtd: 100, kcal: 86, p: 1.6, c: 20.1, g: 0.1, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-batata-inglesa', nome: 'Batata inglesa cozida / assada', categoria: 'carbo', unidade: 'g', baseQtd: 100, kcal: 77, p: 2, c: 17.5, g: 0.1, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-mandioca', nome: 'Mandioca cozida', categoria: 'carbo', unidade: 'g', baseQtd: 100, kcal: 125, p: 0.6, c: 30.1, g: 0.3, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-macarrao-int', nome: 'Macarrão integral cozido', categoria: 'carbo', unidade: 'g', baseQtd: 100, kcal: 131, p: 5.3, c: 26.5, g: 1.1, refeicoes: ['principal'], tags: ['sem_lactose', 'vegetariano', 'vegano'] },
  { id: 'cat-quinoa', nome: 'Quinoa cozida', categoria: 'carbo', unidade: 'g', baseQtd: 100, kcal: 120, p: 4.4, c: 21.3, g: 1.9, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },

  // ===== CARBOIDRATOS DE CAFÉ / LANCHE =====
  { id: 'cat-aveia', nome: 'Aveia em flocos', categoria: 'carbo', unidade: 'g', baseQtd: 40, kcal: 156, p: 6.8, c: 26.5, g: 2.8, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['sem_lactose', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-pao-int', nome: 'Pão 100% integral (fatias)', categoria: 'carbo', unidade: 'g', baseQtd: 50, kcal: 135, p: 6, c: 23, g: 2, refeicoes: ['cafe', 'lanche'], tags: ['sem_lactose', 'vegetariano', 'vegano'] },
  { id: 'cat-tapioca', nome: 'Goma de tapioca hidratada', categoria: 'carbo', unidade: 'g', baseQtd: 60, kcal: 145, p: 0, c: 36, g: 0, refeicoes: ['cafe', 'lanche'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-cuscuz', nome: 'Cuscuz de milho cozido', categoria: 'carbo', unidade: 'g', baseQtd: 100, kcal: 112, p: 2.2, c: 25.3, g: 0.7, refeicoes: ['cafe', 'lanche'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-granola', nome: 'Granola sem açúcar', categoria: 'carbo', unidade: 'g', baseQtd: 40, kcal: 168, p: 4, c: 24, g: 6, refeicoes: ['cafe', 'lanche'], tags: ['sem_lactose', 'vegetariano', 'vegano'] },
  { id: 'cat-rap10', nome: 'Wrap / Tortilha integral', categoria: 'carbo', unidade: 'g', baseQtd: 50, kcal: 142, p: 4.5, c: 24, g: 3, refeicoes: ['cafe', 'lanche'], tags: ['sem_lactose', 'vegetariano', 'vegano'] },

  // ===== FRUTAS (CAFÉ / LANCHE / CEIA) =====
  { id: 'cat-banana', nome: 'Banana prata', categoria: 'fruta', unidade: 'g', baseQtd: 100, kcal: 89, p: 1.1, c: 22.8, g: 0.3, refeicoes: ['cafe', 'lanche'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-maca', nome: 'Maçã média', categoria: 'fruta', unidade: 'g', baseQtd: 130, kcal: 68, p: 0.4, c: 18, g: 0.2, refeicoes: ['cafe', 'lanche'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },
  { id: 'cat-mamao', nome: 'Mamão papaia', categoria: 'fruta', unidade: 'g', baseQtd: 150, kcal: 65, p: 0.8, c: 16, g: 0.2, refeicoes: ['cafe', 'lanche'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },
  { id: 'cat-morango', nome: 'Morango fresco', categoria: 'fruta', unidade: 'g', baseQtd: 100, kcal: 32, p: 0.7, c: 7.7, g: 0.3, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'low_carb_ok'] },
  { id: 'cat-abacaxi', nome: 'Abacaxi em fatias', categoria: 'fruta', unidade: 'g', baseQtd: 120, kcal: 60, p: 0.6, c: 15.7, g: 0.1, refeicoes: ['cafe', 'lanche'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },
  { id: 'cat-kiwi', nome: 'Kiwi', categoria: 'fruta', unidade: 'g', baseQtd: 100, kcal: 61, p: 1.1, c: 14.7, g: 0.5, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },

  // ===== GORDURAS =====
  { id: 'cat-azeite', nome: 'Azeite de oliva extra virgem', categoria: 'gordura', unidade: 'g', baseQtd: 10, kcal: 88, p: 0, c: 0, g: 10, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'low_carb_ok'] },
  { id: 'cat-abacate', nome: 'Abacate', categoria: 'gordura', unidade: 'g', baseQtd: 100, kcal: 160, p: 2, c: 8.5, g: 14.7, refeicoes: ['cafe', 'lanche', 'ceia', 'principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'low_carb_ok'] },
  { id: 'cat-castanhas', nome: 'Castanhas / Nozes', categoria: 'gordura', unidade: 'g', baseQtd: 25, kcal: 162, p: 3.8, c: 3.5, g: 15.8, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'low_carb_ok'] },
  { id: 'cat-pasta-amendoim', nome: 'Pasta de amendoim integral', categoria: 'gordura', unidade: 'g', baseQtd: 20, kcal: 120, p: 5, c: 4, g: 10, refeicoes: ['cafe', 'lanche', 'ceia'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'amendoim'] },
  { id: 'cat-feijao', nome: 'Feijão carioca cozido', categoria: 'gordura', unidade: 'g', baseQtd: 100, kcal: 76, p: 4.8, c: 13.6, g: 0.5, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },

  // ===== VEGETAIS (REFEIÇÃO PRINCIPAL) =====
  { id: 'cat-salada', nome: 'Salada verde + legumes cozidos', categoria: 'vegetal', unidade: 'g', baseQtd: 150, kcal: 55, p: 2.2, c: 10.5, g: 0.4, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo'] },
  { id: 'cat-brocolis', nome: 'Brócolis e abobrinha no vapor', categoria: 'vegetal', unidade: 'g', baseQtd: 150, kcal: 48, p: 3.1, c: 8.2, g: 0.4, refeicoes: ['principal'], tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'baixo_custo', 'low_carb_ok'] }
];

export const AI_FOOD_SUBS = {
  proteina: [
    { nome: '150 g tilápia grelhada', kcal: 192, p: 39, c: 0, g: 4, categoria: 'proteina', tags: ['sem_lactose', 'gluten_free', 'sem_carne_vermelha'] },
    { nome: '140 g patinho moído magro', kcal: 245, p: 41, c: 0, g: 8.4, categoria: 'proteina', tags: ['sem_lactose', 'gluten_free', 'carne_vermelha'] },
    { nome: '160 g atum ao natural', kcal: 186, p: 41, c: 0, g: 1.3, categoria: 'proteina', tags: ['sem_lactose', 'gluten_free', 'sem_carne_vermelha'] },
    { nome: '180 g tofu firme grelhado', kcal: 198, p: 22, c: 4.5, g: 10.8, categoria: 'proteina', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] }
  ],
  carbo: [
    { nome: '160 g mandioca cozida', kcal: 200, p: 1, c: 48, g: 0.5, categoria: 'carbo', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },
    { nome: '150 g macarrão integral cozido', kcal: 197, p: 8, c: 40, g: 1.7, categoria: 'carbo', tags: ['sem_lactose', 'vegetariano', 'vegano'] },
    { nome: '100 g pão 100% integral (2 fatias)', kcal: 270, p: 12, c: 46, g: 4, categoria: 'carbo', tags: ['sem_lactose', 'vegetariano', 'vegano'] }
  ],
  fruta: [
    { nome: '130 g maçã média', kcal: 68, p: 0.4, c: 18, g: 0.2, categoria: 'fruta', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },
    { nome: '150 g mamão papaia', kcal: 65, p: 0.8, c: 16, g: 0.2, categoria: 'fruta', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },
    { nome: '100 g morango fresco', kcal: 32, p: 0.7, c: 7.7, g: 0.3, categoria: 'fruta', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] }
  ],
  gordura: [
    { nome: '25 g castanhas / nozes', kcal: 162, p: 3.8, c: 3.5, g: 15.8, categoria: 'gordura', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },
    { nome: '100 g abacate', kcal: 160, p: 2, c: 8.5, g: 14.7, categoria: 'gordura', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },
    { nome: '20 g pasta de amendoim integral', kcal: 120, p: 5, c: 4, g: 10, categoria: 'gordura', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano', 'amendoim'] }
  ],
  vegetal: [
    { nome: '150 g salada verde + legumes cozidos', kcal: 55, p: 2.2, c: 10.5, g: 0.4, categoria: 'vegetal', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] },
    { nome: '150 g abobrinha e brócolis no vapor', kcal: 48, p: 3.1, c: 8.2, g: 0.4, categoria: 'vegetal', tags: ['sem_lactose', 'gluten_free', 'vegetariano', 'vegano'] }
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

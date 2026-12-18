import { INITIAL_WEEK_SCHEDULE, FOOD_CATALOG } from '../data/initialData';

let seq = 0;
const uid = (prefix) => `${prefix}-${Date.now()}-${++seq}`;

const EXERCISE_BANK = {
  Peitoral: [
    { nome: 'Supino inclinado com halteres', series: '3x10-12', descanso: '60s', musculo: 'Peitoral superior' },
    { nome: 'Crucifixo reto com halteres', series: '3x12-15', descanso: '45s', musculo: 'Peitoral' },
    { nome: 'Supino na máquina', series: '3x10-12', descanso: '60s', musculo: 'Peitoral' },
    { nome: 'Paralelas / Mergulho assistido', series: '3x8-12', descanso: '75s', musculo: 'Peitoral' }
  ],
  'Peitoral superior': [
    { nome: 'Supino inclinado na máquina', series: '3x10-12', descanso: '60s', musculo: 'Peitoral superior' },
    { nome: 'Crucifixo inclinado com halteres', series: '3x12-15', descanso: '45s', musculo: 'Peitoral superior' },
    { nome: 'Flexão inclinada', series: '3x12-15', descanso: '45s', musculo: 'Peitoral superior' }
  ],
  Ombros: [
    { nome: 'Desenvolvimento Arnold', series: '3x10-12', descanso: '60s', musculo: 'Ombros' },
    { nome: 'Elevação frontal com halteres', series: '3x12-15', descanso: '45s', musculo: 'Ombros' },
    { nome: 'Desenvolvimento na máquina', series: '3x10-12', descanso: '60s', musculo: 'Ombros' }
  ],
  'Deltoide lateral': [
    { nome: 'Elevação lateral no cabo', series: '3x12-15', descanso: '45s', musculo: 'Deltoide lateral' },
    { nome: 'Elevação lateral na máquina', series: '3x12-15', descanso: '45s', musculo: 'Deltoide lateral' },
    { nome: 'Remada alta com halteres', series: '3x12', descanso: '60s', musculo: 'Deltoide lateral' }
  ],
  Tríceps: [
    { nome: 'Tríceps francês com halter', series: '3x12', descanso: '45s', musculo: 'Tríceps' },
    { nome: 'Tríceps testa com barra W', series: '3x10-12', descanso: '60s', musculo: 'Tríceps' },
    { nome: 'Tríceps na polia barra reta', series: '3x12-15', descanso: '45s', musculo: 'Tríceps' }
  ],
  Dorsais: [
    { nome: 'Pulldown na polia', series: '3x12-15', descanso: '60s', musculo: 'Dorsais' },
    { nome: 'Puxada triângulo na polia', series: '3x10-12', descanso: '75s', musculo: 'Dorsais' },
    { nome: 'Barra fixa (ou graviton)', series: '3x8-10', descanso: '75s', musculo: 'Dorsais' }
  ],
  'Costas médias': [
    { nome: 'Remada baixa na polia', series: '3x10-12', descanso: '60s', musculo: 'Costas médias' },
    { nome: 'Remada cavalinho', series: '3x10', descanso: '75s', musculo: 'Costas médias' },
    { nome: 'Remada unilateral com halter', series: '3x10-12', descanso: '60s', musculo: 'Costas médias' }
  ],
  'Posterior de ombro': [
    { nome: 'Face pull com corda', series: '3x12-15', descanso: '45s', musculo: 'Posterior de ombro' },
    { nome: 'Crucifixo inverso com halteres', series: '3x12-15', descanso: '45s', musculo: 'Posterior de ombro' },
    { nome: 'Voador inverso', series: '3x12-15', descanso: '45s', musculo: 'Posterior de ombro' }
  ],
  Bíceps: [
    { nome: 'Rosca alternada com halteres', series: '3x10-12', descanso: '60s', musculo: 'Bíceps' },
    { nome: 'Rosca Scott na máquina', series: '3x10-12', descanso: '60s', musculo: 'Bíceps' },
    { nome: 'Rosca direta no cabo', series: '3x12-15', descanso: '45s', musculo: 'Bíceps' }
  ],
  'Braquial / Antebraço': [
    { nome: 'Rosca martelo no cabo', series: '3x12', descanso: '45s', musculo: 'Braquial / Antebraço' },
    { nome: 'Rosca inversa com barra', series: '3x12-15', descanso: '45s', musculo: 'Braquial / Antebraço' }
  ],
  'Quadríceps / Glúteos': [
    { nome: 'Leg press 45°', series: '3x10-12', descanso: '75s', musculo: 'Quadríceps / Glúteos' },
    { nome: 'Agachamento búlgaro', series: '3x10 cada', descanso: '75s', musculo: 'Quadríceps / Glúteos' },
    { nome: 'Agachamento no hack', series: '3x10-12', descanso: '75s', musculo: 'Quadríceps / Glúteos' }
  ],
  Quadríceps: [
    { nome: 'Afundo com halteres', series: '3x10 cada', descanso: '60s', musculo: 'Quadríceps' },
    { nome: 'Cadeira extensora unilateral', series: '3x12-15', descanso: '60s', musculo: 'Quadríceps' }
  ],
  'Glúteos / Posterior': [
    { nome: 'Elevação pélvica na máquina', series: '3x10-12', descanso: '75s', musculo: 'Glúteos / Posterior' },
    { nome: 'Stiff com halteres', series: '3x10-12', descanso: '75s', musculo: 'Glúteos / Posterior' }
  ],
  'Posterior de coxa': [
    { nome: 'Cadeira flexora', series: '3x12', descanso: '60s', musculo: 'Posterior de coxa' },
    { nome: 'Flexora em pé', series: '3x12-15', descanso: '60s', musculo: 'Posterior de coxa' }
  ],
  Panturrilha: [
    { nome: 'Panturrilha sentado', series: '4x15', descanso: '45s', musculo: 'Panturrilha' },
    { nome: 'Panturrilha no leg press', series: '4x15', descanso: '45s', musculo: 'Panturrilha' }
  ]
};

const WEEKDAY_PATTERNS = [
  { label: 'Segunda', regex: /\bseg(?:unda(?:-feira)?)?\b/i },
  { label: 'Terça', regex: /\bter(?:[cç]a(?:-feira)?)?\b/i },
  { label: 'Quarta', regex: /\bqua(?:rta(?:-feira)?)?\b/i },
  { label: 'Quinta', regex: /\bqui(?:nta(?:-feira)?)?\b/i },
  { label: 'Sexta', regex: /\bsex(?:ta(?:-feira)?)?\b/i },
  { label: 'Sábado', regex: /\bs[áa]b(?:ado)?\b/i },
  { label: 'Domingo', regex: /\bdom(?:ingo)?\b/i }
];

function extractWeekDays(txt) {
  const found = [];
  for (const { label, regex } of WEEKDAY_PATTERNS) {
    if (regex.test(txt) && !found.includes(label)) {
      found.push(label);
    }
  }
  return found;
}

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}

function extractWeeks(txt, fallback = 8) {
  const m = txt.match(/(\d{1,2})\s*(?:semanas?|sem\.?|weeks?)/i);
  if (!m) return fallback;
  return clamp(Number(m[1]), 1, 24);
}

function extractSessionMinutes(txt) {
  const m = txt.match(/(\d{2,3})\s*(?:min|minutos?)(?!\s*\/\s*km)/i);
  if (!m) return null;
  const val = Number(m[1]);
  return val >= 20 && val <= 180 ? val : null;
}

function extractRepsTarget(txt) {
  const rangeMatch = txt.match(/(\d{1,2})\s*[-–a]\s*(\d{1,2})\s*(?:reps?|repeti[cç][oõ]es?)/i);
  if (rangeMatch) return `${rangeMatch[1]}-${rangeMatch[2]}`;
  const singleMatch = txt.match(/(\d{1,2})\s*(?:reps?|repeti[cç][oõ]es?)/i);
  if (singleMatch) return String(clamp(Number(singleMatch[1]), 3, 30));
  return null;
}

function extractEffortProfile(txt) {
  const rpeMatch = txt.match(/rpe\s*(\d(?:[.,]\d)?)/i);
  const rpe = rpeMatch ? clamp(Number(rpeMatch[1].replace(',', '.')), 5, 10) : null;
  const ateFalha = /falha|até a falha|ate a falha|rir\s*0|exaust[aã]o/i.test(txt);
  const intenso = ateFalha || (rpe !== null && rpe >= 9) || /intenso|pesado|hardcore|máximo|maximo/i.test(txt);
  const leve = !intenso && ((rpe !== null && rpe <= 6.5) || /leve|suave|recupera[cç][aã]o|iniciante/i.test(txt));

  let label = null;
  if (ateFalha) label = 'até a falha';
  else if (rpe !== null) label = `RPE ${rpe}`;
  else if (intenso) label = 'esforço alto';
  else if (leve) label = 'esforço leve';

  return { rpe, ateFalha, intenso, leve, label };
}

function extractExercisesPerDay(txt, sessionMinutes, effort) {
  const explicitMatch = txt.match(
    /(\d{1,2})\s*(?:exerc[íi]cios?|movimentos?|itens?)(?:\s*(?:por|ao|no)\s*(?:dia|ficha|treino))?/i
  );
  if (explicitMatch) return clamp(Number(explicitMatch[1]), 3, 12);
  if (sessionMinutes) {
    if (sessionMinutes <= 35) return 4;
    if (sessionMinutes <= 50) return 5;
    if (sessionMinutes <= 70) return 6;
    if (sessionMinutes <= 90) return 7;
    return 8;
  }
  if (effort.intenso) return 6;
  return null;
}

function parseSetsFromSeries(seriesStr, fallbackSets = 3) {
  const m = String(seriesStr || '').match(/^(\d+(?:-\d+)?)\s*x/i);
  return m ? m[1] : String(fallbackSets);
}

function formatPace(secPerKm) {
  const totalSec = Math.max(180, Math.min(720, Math.round(secPerKm)));
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min}:${String(sec).padStart(2, '0')} /km`;
}

function parseRunningTargetPaceSec(txt, alvoKm) {
  const paceMatch = txt.match(/(?:pace|ritmo)?\s*(\d{1,2})[:.](\d{2})\s*(?:\/?\s*km|min)?/i);
  if (paceMatch) {
    const mins = Number(paceMatch[1]);
    const secs = Number(paceMatch[2]);
    if (mins >= 3 && mins <= 12 && secs < 60) return mins * 60 + secs;
  }
  const speedMatch = txt.match(/(\d{1,2}(?:[.,]\d)?)\s*km\s*\/?\s*h/i);
  if (speedMatch) {
    const speed = Number(speedMatch[1].replace(',', '.'));
    if (speed > 3 && speed < 26) return 3600 / speed;
  }
  const hMinMatch = txt.match(/(\d{1,2})\s*h(?:oras?)?\s*(?:e\s*)?(\d{1,2})?\s*m?/i);
  if (hMinMatch && /h|hora/.test(txt)) {
    const totalMin = Number(hMinMatch[1]) * 60 + Number(hMinMatch[2] || 0);
    if (totalMin > 10 && alvoKm > 0) return (totalMin * 60) / alvoKm;
  }
  const timeMatch = txt.match(/(?:em|abaixo de|sub|para)?\s*(\d{2,3})\s*(?:min|minutos?)/i);
  if (timeMatch) {
    const mins = Number(timeMatch[1]);
    const distRef = alvoKm || 5;
    if (mins >= 12 && mins <= 360) return (mins * 60) / distRef;
  }
  return null;
}

function applyWorkoutStyle(ex, opts) {
  const { forca, resistencia, evitaOmbro, evitaJoelho, evitaLombar, repsTarget, effort, sessionMinutes } = opts;
  let nome = ex.nome;
  let setsPart = parseSetsFromSeries(ex.series, 3);
  let repsPart = repsTarget || String(ex.series || '3x10-12').split('x')[1] || '10-12';
  let descanso = ex.descanso || '60s';

  if (forca) {
    setsPart = '4-5';
    if (!repsTarget) repsPart = '5-6';
    descanso = '120s';
  } else if (resistencia) {
    setsPart = '3';
    if (!repsTarget) repsPart = '15-20';
    descanso = '40s';
  }

  if (effort?.ateFalha) descanso = '90s';
  else if (effort?.intenso && descanso === '45s') descanso = '60s';
  else if (effort?.leve) descanso = '45s';
  if (sessionMinutes && sessionMinutes <= 40) descanso = '45s';

  if (evitaOmbro && /desenvolvimento|elevação lateral|remada alta|supino/i.test(nome)) {
    if (/desenvolvimento/i.test(nome)) nome = 'Elevação frontal neutra no cabo';
    else if (/supino/i.test(nome)) nome = 'Crucifixo na máquina (amplitude curta)';
    else if (/remada alta/i.test(nome)) nome = 'Face pull leve';
  }
  if (evitaJoelho && /agachamento|leg press|afundo|extensora/i.test(nome)) nome = 'Elevação pélvica na máquina';
  if (evitaLombar && /stiff|remada curvada|agachamento livre/i.test(nome)) {
    nome = /remada/i.test(nome) ? 'Remada apoiada no peito (máquina)' : 'Cadeira flexora';
  }

  return { ...ex, nome, series: `${setsPart}x${repsPart}`, descanso };
}

function expandWorkoutExercises(workout, targetCount, opts) {
  if (!targetCount) return workout;
  const list = [...(workout.exercicios || [])];
  const seen = new Set(list.map((e) => (e.nome || '').trim().toLowerCase()));
  const titleLower = (workout.titulo || '').toLowerCase();

  const muscles = Array.from(new Set(list.map((e) => e.musculo).filter(Boolean)));
  if (muscles.length === 0) {
    if (titleLower.includes('costa') || titleLower.includes('pull')) muscles.push('Dorsais', 'Costas médias', 'Bíceps', 'Posterior de ombro');
    else if (titleLower.includes('perna') || titleLower.includes('leg')) muscles.push('Quadríceps / Glúteos', 'Posterior de coxa', 'Quadríceps', 'Panturrilha');
    else if (titleLower.includes('ombro')) muscles.push('Ombros', 'Deltoide lateral', 'Posterior de ombro');
    else muscles.push('Peitoral', 'Peitoral superior', 'Ombros', 'Tríceps');
  }

  const pool = [...muscles, ...Object.keys(EXERCISE_BANK).filter((m) => !muscles.includes(m))];
  let cursor = 0;
  let guard = 0;

  while (list.length < targetCount && guard < 80) {
    guard += 1;
    const m = pool[cursor % pool.length];
    cursor += 1;
    const candidates = EXERCISE_BANK[m] || [];
    const pick =
      candidates.find((c) => {
        if (seen.has(c.nome.toLowerCase())) return false;
        if (opts.emCasa && /máquina|polia|crossover|leg press|hack|scott|graviton/i.test(c.nome)) return false;
        return true;
      }) || candidates.find((c) => !seen.has(c.nome.toLowerCase()));

    if (pick) {
      const styled = applyWorkoutStyle(
        {
          id: uid('extra'),
          nome: pick.nome,
          series: pick.series,
          descanso: pick.descanso,
          musculo: pick.musculo || m,
          carga: '',
          feito: false,
          url: `https://www.hipertrofia.org/blog/?s=${encodeURIComponent(pick.nome)}`
        },
        opts
      );
      seen.add(styled.nome.toLowerCase());
      list.push(styled);
    }
  }

  return { ...workout, exercicios: list.slice(0, targetCount) };
}

export function generateContextualExercise(currentWorkout, aiHistory = []) {
  const existing = currentWorkout?.exercicios || [];
  const existingNames = new Set(existing.map((e) => (e.nome || '').trim().toLowerCase()));
  const titleLower = (currentWorkout?.titulo || '').toLowerCase();
  const recentWorkoutPrompt = (aiHistory || []).find((h) => h.tipo === 'treino')?.texto?.toLowerCase() || '';

  const muscleCounts = {};
  for (const ex of existing) {
    if (ex.musculo) muscleCounts[ex.musculo] = (muscleCounts[ex.musculo] || 0) + 1;
  }

  let candidateMuscles = Object.keys(muscleCounts).sort((a, b) => muscleCounts[a] - muscleCounts[b]);
  if (candidateMuscles.length === 0) {
    if (titleLower.includes('costa') || titleLower.includes('pull')) candidateMuscles = ['Dorsais', 'Costas médias', 'Bíceps'];
    else if (titleLower.includes('perna') || titleLower.includes('leg')) candidateMuscles = ['Quadríceps / Glúteos', 'Posterior de coxa', 'Panturrilha'];
    else candidateMuscles = ['Peitoral', 'Ombros', 'Tríceps'];
  }

  const prefersHome = recentWorkoutPrompt.includes('casa') || recentWorkoutPrompt.includes('halter');
  const commonSeries = existing[0]?.series || '3x10-12';
  const commonRest = existing[0]?.descanso || '60s';

  for (const m of candidateMuscles) {
    const options = EXERCISE_BANK[m] || [];
    const available = options.filter((o) => !existingNames.has(o.nome.toLowerCase()));
    const chosen = available.find((o) => (prefersHome ? /halter|flexão|búlgaro|unilateral/i.test(o.nome) : true)) || available[0];
    if (chosen) {
      return { nome: chosen.nome, series: chosen.series || commonSeries, descanso: chosen.descanso || commonRest, musculo: chosen.musculo || m, carga: '' };
    }
  }

  const fallbackMuscle = candidateMuscles[0] || 'Geral';
  return { nome: `Variação complementar (${fallbackMuscle})`, series: commonSeries, descanso: commonRest, musculo: fallbackMuscle, carga: '' };
}

function getLatestWeightKg(prev) {
  const logWeight = Number(prev?.bodyLogs?.[0]?.peso || 0);
  if (logWeight > 30) return logWeight;
  const profileWeight = Number(prev?.bodyProfile?.pesoKg || 0);
  if (profileWeight > 30) return profileWeight;
  return 75;
}

function estimateDailyActivityKcal(prev) {
  const runPlans = prev?.runningPlan || [];
  const totalWeeks = Math.max(1, new Set(runPlans.map((r) => r.semana)).size);
  const runWeekKm = runPlans.length
    ? runPlans.reduce((acc, r) => acc + Number(r.distancia || 0), 0) / totalWeeks
    : 0;
  const peso = getLatestWeightKg(prev);
  // Aproximação clássica: ~1 kcal por kg por km corrido
  const corridaKcalDia = Math.round((runWeekKm * peso * 1.0) / 7);

  const workoutDays = (prev?.weekSchedule || []).filter(
    (d) => d.ficha && d.ficha !== '-'
  ).length || Object.values(prev?.workouts || {}).filter((w) => (w.exercicios || []).length > 0).length;

  const avgExercises = (() => {
    const list = Object.values(prev?.workouts || {}).filter((w) => (w.exercicios || []).length > 0);
    if (list.length === 0) return 5;
    return list.reduce((acc, w) => acc + w.exercicios.length, 0) / list.length;
  })();

  // Estimativa: ~45 kcal por exercício/sessão distribuído na semana
  const musculacaoKcalDia = Math.round((workoutDays * avgExercises * 45) / 7);
  return { corridaKcalDia, musculacaoKcalDia, totalAtividadesDia: corridaKcalDia + musculacaoKcalDia };
}

function calculatePhysiologicalTargets(prev, txt, kcalMatch, protMatch) {
  const profile = prev?.bodyProfile || {};
  const peso = getLatestWeightKg(prev);
  const altura = Number(profile.alturaCm || 175);
  const idade = Number(profile.idade || 30);
  const sexo = profile.sexo === 'F' ? 'F' : 'M';

  // TMB (Mifflin-St Jeor)
  const bmr = Math.round(
    sexo === 'F'
      ? 10 * peso + 6.25 * altura - 5 * idade - 161
      : 10 * peso + 6.25 * altura - 5 * idade + 5
  );

  const activityMap = { sedentario: 1.2, leve: 1.375, moderado: 1.5, intenso: 1.65, atleta: 1.8 };
  const baseFactor = activityMap[profile.nivelAtividade] || 1.4;
  const { corridaKcalDia, musculacaoKcalDia, totalAtividadesDia } = estimateDailyActivityKcal(prev);

  // TDEE = TMB * fator basal + gasto médio diário das atividades registradas
  const tdee = Math.round(bmr * baseFactor + totalAtividadesDia);

  const secar = /secar|emagrecer|déficit|deficit|cutting|perder peso/.test(txt);
  const ganhar = /ganhar|massa|hipertrofia|bulking|crescer/.test(txt);
  const manutencao = /manuten[cç][aã]o|manter/.test(txt);

  let goalAdj = 0;
  if (secar) goalAdj = -400;
  else if (ganhar) goalAdj = 300;
  else if (!manutencao && profile.objetivo === 'cutting') goalAdj = -350;
  else if (!manutencao && profile.objetivo === 'bulking') goalAdj = 250;

  const kcal = kcalMatch ? clamp(Number(kcalMatch[1]), 1200, 5000) : clamp(tdee + goalAdj, 1300, 4500);
  const protPerKg = ganhar ? 2.1 : secar ? 2.2 : 1.9;
  const proteina = protMatch ? clamp(Number(protMatch[1]), 60, 350) : Math.round(peso * protPerKg);
  const gordura = Math.max(Math.round(peso * 0.8), Math.round((kcal * 0.25) / 9));
  const carbo = Math.max(20, Math.round((kcal - proteina * 4 - gordura * 9) / 4));

  return {
    kcal,
    proteina,
    carbo,
    gordura,
    bmr,
    tdee,
    corridaKcalDia,
    musculacaoKcalDia,
    totalAtividadesDia,
    peso
  };
}

function scaleCatalogItem(item, targetKcal, targetProtein) {
  const byKcal = targetKcal && item.kcal > 0 ? targetKcal / item.kcal : 1;
  const byProt = targetProtein && item.p > 0 ? targetProtein / item.p : byKcal;
  const factor = clamp(targetProtein && item.p >= 12 ? (byProt * 0.7 + byKcal * 0.3) : byKcal, 0.4, 2.5);
  const qtd = Math.max(10, Math.round((item.baseQtd * factor) / 5) * 5);
  const ratio = qtd / item.baseQtd;
  return {
    id: uid('al'),
    nome: `${qtd} ${item.unidade} ${item.nome.toLowerCase()}`,
    kcal: Math.round(item.kcal * ratio),
    p: Number((item.p * ratio).toFixed(1)),
    c: Number((item.c * ratio).toFixed(1)),
    g: Number((item.g * ratio).toFixed(1)),
    categoria: item.categoria,
    refeicoes: item.refeicoes || [],
    tags: item.tags || []
  };
}

function extractBlockedFoods(txt, vegano, vegetariano, semLactose, semCarneVermelha) {
  const blocked = new Set();
  if (vegano) blocked.add('laticinio').add('carne_vermelha').add('peixe');
  if (vegetariano) blocked.add('carne_vermelha').add('peixe');
  if (semLactose) blocked.add('laticinio');
  if (semCarneVermelha) blocked.add('carne_vermelha');

  const negMatches = [...txt.matchAll(/(?:sem|evitar|tirar|nao quero|não quero)\s+([a-zà-ú0-9\s-]{2,24})/gi)];
  const keywords = [];
  for (const m of negMatches) {
    const term = m[1].split(/\b(?:e|ou|com|mas|para)\b/)[0].trim();
    if (term) keywords.push(term);
  }
  return { blocked, keywords };
}

function isFoodAllowed(item, vegano, vegetariano, semLactose, semCarneVermelha, blockedInfo) {
  const tags = item.tags || [];
  const name = item.nome.toLowerCase();
  if (vegano && (!tags.includes('vegano') || /ovo|mel|leite|iogurte|whey|cottage|ricota/.test(name))) return false;
  if (vegetariano && (tags.includes('carne_vermelha') || tags.includes('peixe') || /frango|tilápia|salmão|atum|sardinha|lombo|carne/.test(name))) return false;
  if (semLactose && (tags.includes('laticinio') || /iogurte|whey|leite|queijo|cottage|ricota/.test(name))) return false;
  if (semCarneVermelha && (tags.includes('carne_vermelha') || /patinho|alcatra|boi|carne/.test(name))) return false;
  if (blockedInfo.keywords.some((kw) => kw.length >= 3 && name.includes(kw))) return false;
  return true;
}

function pickFromCatalog(categoria, mealType, opts, fallbackId) {
  const { vegano, vegetariano, semLactose, semCarneVermelha, blockedInfo, baixoCusto, usedIds } = opts;
  const byCatAndMeal = FOOD_CATALOG.filter(
    (c) =>
      c.categoria === categoria &&
      (!c.refeicoes || c.refeicoes.includes(mealType)) &&
      isFoodAllowed(c, vegano, vegetariano, semLactose, semCarneVermelha, blockedInfo)
  );
  const pool = byCatAndMeal.length > 0
    ? byCatAndMeal
    : FOOD_CATALOG.filter(
        (c) =>
          c.categoria === categoria &&
          isFoodAllowed(c, vegano, vegetariano, semLactose, semCarneVermelha, blockedInfo)
      );

  const unusedPool = pool.filter((c) => !usedIds.has(c.id));
  const finalPool = unusedPool.length > 0 ? unusedPool : pool;

  if (baixoCusto) {
    const cheap = finalPool.find((c) => (c.tags || []).includes('baixo_custo'));
    if (cheap) {
      usedIds.add(cheap.id);
      return cheap;
    }
  }
  const chosen = finalPool[0] || FOOD_CATALOG.find((c) => c.id === fallbackId) || FOOD_CATALOG[0];
  usedIds.add(chosen.id);
  return chosen;
}

function buildShoppingFromMeals(meals, existingList = []) {
  const boughtNames = new Set((existingList || []).filter((i) => i.comprado).map((i) => (i.nome || '').toLowerCase()));
  const counts = {};
  for (const m of meals) {
    for (const al of m.alimentos || []) {
      const key = (al.nome || '').replace(/^\d+\s*(?:g|ml)\s*/i, '').trim();
      if (!key) continue;
      counts[key] = (counts[key] || 0) + 1;
    }
  }
  const generated = Object.entries(counts).slice(0, 14).map(([nome, freq]) => ({
    id: uid('shop'),
    nome: `${nome} (${freq * 7}x/sem)`,
    categoria: 'Extras',
    comprado: boughtNames.has(nome.toLowerCase())
  }));
  return [...generated, ...(existingList || []).filter((i) => i.comprado)];
}

export function getSmartFoodSubs(food, meals = [], aiHistory = []) {
  const dietPrompt = (aiHistory || []).find((h) => h.tipo === 'dieta')?.texto?.toLowerCase() || '';
  const vegano = /vegano/.test(dietPrompt);
  const vegetariano = vegano || /vegetariano|sem carne/.test(dietPrompt);
  const semLactose = vegano || /sem lactose|lactose|leite/.test(dietPrompt);
  const semCarneVermelha = vegetariano || /sem carne vermelha/.test(dietPrompt);
  const blockedInfo = extractBlockedFoods(dietPrompt, vegano, vegetariano, semLactose, semCarneVermelha);

  const cat = food?.categoria || 'carbo';
  const targetKcal = Number(food?.kcal || 150);
  const mealTypes = food?.refeicoes || [];
  const candidates = FOOD_CATALOG.filter(
    (c) =>
      c.categoria === cat &&
      (mealTypes.length === 0 || !c.refeicoes || c.refeicoes.some((t) => mealTypes.includes(t))) &&
      isFoodAllowed(c, vegano, vegetariano, semLactose, semCarneVermelha, blockedInfo)
  );

  const used = new Set((meals || []).flatMap((m) => (m.alimentos || []).map((a) => a.nome.toLowerCase())));
  return candidates
    .map((c) => {
      const scaled = scaleCatalogItem(c, targetKcal, Number(food?.p || 0));
      const diff = Math.abs(scaled.kcal - targetKcal) + (used.has(scaled.nome.toLowerCase()) ? 80 : 0);
      return { ...scaled, _diff: diff };
    })
    .sort((a, b) => a._diff - b._diff)
    .slice(0, 4)
    .map(({ _diff, ...rest }) => rest);
}

export function applySmartAiRequest(prev, tipo, rawText) {
  const txt = (rawText || '').toLowerCase();

  if (tipo === 'treino') {
    const focaOmbro = txt.includes('ombro');
    const focaPeito = txt.includes('peito') || txt.includes('peitoral');
    const focaCostas = txt.includes('costa') || txt.includes('dorsal');
    const focaBracos = txt.includes('braço') || txt.includes('braco') || txt.includes('bíceps') || txt.includes('biceps') || txt.includes('tríceps') || txt.includes('triceps');
    const focaPernas = txt.includes('perna') || txt.includes('coxa') || txt.includes('glúteo') || txt.includes('gluteo');
    const emCasa = txt.includes('casa') || txt.includes('halter') || txt.includes('sem academia');
    const forca = txt.includes('força') || txt.includes('forca') || txt.includes('carga');
    const resistencia = txt.includes('resistência') || txt.includes('resistencia') || txt.includes('condicionamento');
    const evitaOmbro = /dor.*ombro|lesão.*ombro|lesao.*ombro|sem ombro/.test(txt);
    const evitaJoelho = /dor.*joelho|lesão.*joelho|lesao.*joelho|sem joelho/.test(txt);
    const evitaLombar = /dor.*lombar|lesão.*lombar|lesao.*lombar|sem lombar/.test(txt);
    const semanas = extractWeeks(txt, 0);
    const sessionMinutes = extractSessionMinutes(txt);
    const repsTarget = extractRepsTarget(txt);
    const effort = extractEffortProfile(txt);
    const exercisesPerDay = extractExercisesPerDay(txt, sessionMinutes, effort);
    const styleOpts = { forca, resistencia, evitaOmbro, evitaJoelho, evitaLombar, repsTarget, effort, sessionMinutes, emCasa };

    const baseWorkouts = {
      A: {
        titulo: `Ficha A — ${focaOmbro ? 'Ênfase Ombros' : focaPeito ? 'Ênfase Peito' : 'Peito, Ombros e Tríceps'} (IA)`,
        exercicios: [
          { id: uid('a1'), nome: emCasa ? 'Flexão de braço inclinada' : focaOmbro ? 'Desenvolvimento militar com barra' : 'Supino reto com halteres', series: focaPeito || focaOmbro ? '4x8-10' : '4x10', descanso: '75s', musculo: 'Peitoral', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/03/28/supino-reto-com-barra/' },
          { id: uid('a2'), nome: emCasa ? 'Supino no chão com halteres' : 'Supino inclinado na máquina', series: '3x10-12', descanso: '60s', musculo: 'Peitoral superior', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/12/supino-inclinado-com-halteres/' },
          { id: uid('a3'), nome: focaOmbro ? 'Elevação lateral no cabo' : 'Desenvolvimento Arnold', series: focaOmbro ? '4x12-15' : '3x10-12', descanso: '60s', musculo: 'Ombros', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/03/desenvolvimento-com-halteres/' },
          { id: uid('a4'), nome: emCasa ? 'Crucifixo com halteres' : 'Crucifixo no crossover', series: '3x12-15', descanso: '45s', musculo: 'Peitoral', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/05/elevacao-lateral/' },
          { id: uid('a5'), nome: focaBracos ? 'Tríceps testa com barra W' : 'Tríceps francês com halter', series: focaBracos ? '4x12' : '3x12', descanso: '45s', musculo: 'Tríceps', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/06/14/triceps-pulley/' }
        ].map((ex) => applyWorkoutStyle(ex, styleOpts))
      },
      B: {
        titulo: `Ficha B — ${focaCostas ? 'Ênfase Costas' : focaBracos ? 'Ênfase Braços' : 'Costas e Bíceps'} (IA)`,
        exercicios: [
          { id: uid('b1'), nome: emCasa ? 'Remada unilateral com halter' : 'Puxada triângulo na polia', series: focaCostas ? '4x8-10' : '4x10-12', descanso: '75s', musculo: 'Dorsais', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/10/puxada-frontal/' },
          { id: uid('b2'), nome: focaCostas ? 'Remada cavalinho' : emCasa ? 'Remada curvada com halteres' : 'Remada baixa na polia', series: '4x10', descanso: '75s', musculo: 'Costas médias', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/19/remada-curvada/' },
          { id: uid('b3'), nome: emCasa ? 'Crucifixo inverso com halteres' : 'Face pull com corda', series: '3x12-15', descanso: '45s', musculo: 'Posterior de ombro', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/07/02/crucifixo-inverso/' },
          { id: uid('b4'), nome: 'Rosca alternada com halteres', series: focaBracos ? '4x10-12' : '3x10-12', descanso: '60s', musculo: 'Bíceps', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/17/rosca-direta/' },
          { id: uid('b5'), nome: emCasa ? 'Rosca martelo com halteres' : 'Rosca Scott na máquina', series: focaBracos ? '4x12' : '3x12', descanso: '45s', musculo: 'Bíceps', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/06/07/rosca-martelo/' }
        ].map((ex) => applyWorkoutStyle(ex, styleOpts))
      },
      C: {
        titulo: `Ficha C — ${focaPernas ? 'Ênfase Pernas' : 'Pernas e Panturrilha'} (IA)`,
        exercicios: [
          { id: uid('c1'), nome: emCasa ? 'Agachamento búlgaro com halteres' : focaPernas ? 'Agachamento livre' : 'Leg press 45°', series: focaPernas ? '4x8-10' : '4x10', descanso: '90s', musculo: 'Quadríceps / Glúteos', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/03/21/agachamento-livre/' },
          { id: uid('c2'), nome: 'Afundo com halteres', series: '3x10 cada', descanso: '60s', musculo: 'Quadríceps', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/24/cadeira-extensora/' },
          { id: uid('c3'), nome: 'Stiff com halteres', series: focaPernas ? '4x10-12' : '3x12', descanso: '75s', musculo: 'Glúteos / Posterior', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/26/stiff/' },
          { id: uid('c4'), nome: emCasa ? 'Elevação pélvica com halter' : 'Cadeira flexora', series: '3x12', descanso: '60s', musculo: 'Posterior de coxa', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/31/mesa-flexora/' },
          { id: uid('c5'), nome: emCasa ? 'Panturrilha unilateral no degrau' : 'Panturrilha sentado', series: '4x15', descanso: '45s', musculo: 'Panturrilha', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/06/21/panturrilha-em-pe/' }
        ].map((ex) => applyWorkoutStyle(ex, styleOpts))
      }
    };

    const daysDetected = extractWeekDays(txt);
    const freqMatch = txt.match(/([2-6])\s*x|([2-6])\s*dias/);
    const freq = daysDetected.length > 0 ? daysDetected.length : freqMatch ? Number(freqMatch[1] || freqMatch[2]) : null;
    let finalWorkouts = baseWorkouts;

    if (freq === 2) {
      finalWorkouts = { A: { ...baseWorkouts.A, titulo: 'Ficha A (Dia 1) — Superior / Full A (IA)' }, B: { ...baseWorkouts.C, titulo: 'Ficha B (Dia 2) — Inferior / Full B (IA)' } };
    } else if (freq === 5) {
      finalWorkouts = {
        A: { ...baseWorkouts.A, titulo: 'Ficha A (Dia 1) — Peito e Tríceps (IA)' },
        B: { ...baseWorkouts.B, titulo: 'Ficha B (Dia 2) — Costas e Bíceps (IA)' },
        C: { ...baseWorkouts.C, titulo: 'Ficha C (Dia 3) — Pernas e Glúteos (IA)' },
        D: {
          titulo: 'Ficha D (Dia 4) — Ombros e Trapézio (IA)',
          exercicios: [
            { id: uid('d1'), nome: emCasa ? 'Desenvolvimento com halteres' : 'Desenvolvimento militar com barra', series: '4x8-10', descanso: '75s', musculo: 'Ombros', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/03/desenvolvimento-com-halteres/' },
            { id: uid('d2'), nome: emCasa ? 'Elevação lateral com halteres' : 'Elevação lateral no cabo', series: '4x12-15', descanso: '45s', musculo: 'Deltoide lateral', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/05/elevacao-lateral/' },
            { id: uid('d3'), nome: 'Crucifixo inverso na máquina', series: '3x12-15', descanso: '45s', musculo: 'Posterior de ombro', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/07/02/crucifixo-inverso/' },
            { id: uid('d4'), nome: 'Remada alta com halteres', series: '3x12', descanso: '60s', musculo: 'Deltoide lateral', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/05/elevacao-lateral/' }
          ].map((ex) => applyWorkoutStyle(ex, styleOpts))
        },
        E: {
          titulo: 'Ficha E (Dia 5) — Posterior, Core e Reforço (IA)',
          exercicios: [
            { id: uid('e1'), nome: 'Stiff com barra', series: '4x10', descanso: '75s', musculo: 'Glúteos / Posterior', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/04/26/stiff/' },
            { id: uid('e2'), nome: 'Mesa flexora', series: '3x12', descanso: '60s', musculo: 'Posterior de coxa', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/05/31/mesa-flexora/' },
            { id: uid('e3'), nome: 'Rosca martelo com halteres', series: '3x12', descanso: '45s', musculo: 'Braquial / Antebraço', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/06/07/rosca-martelo/' },
            { id: uid('e4'), nome: 'Panturrilha em pé', series: '4x15', descanso: '45s', musculo: 'Panturrilha', carga: '', feito: false, url: 'https://www.hipertrofia.org/blog/2018/06/21/panturrilha-em-pe/' }
          ].map((ex) => applyWorkoutStyle(ex, styleOpts))
        }
      };
    } else if (freq === 6) {
      finalWorkouts = {
        A: { ...baseWorkouts.A, titulo: 'Ficha A (Dia 1) — Push 1 (Peito/Ombro/Tríceps)' },
        B: { ...baseWorkouts.B, titulo: 'Ficha B (Dia 2) — Pull 1 (Costas/Bíceps)' },
        C: { ...baseWorkouts.C, titulo: 'Ficha C (Dia 3) — Legs 1 (Quadríceps/Panturrilha)' },
        D: { titulo: 'Ficha D (Dia 4) — Push 2 (Ênfase Ombros/Peito)', exercicios: baseWorkouts.A.exercicios.map((ex) => ({ ...ex, id: uid('d') })) },
        E: { titulo: 'Ficha E (Dia 5) — Pull 2 (Ênfase Dorsais/Bíceps)', exercicios: baseWorkouts.B.exercicios.map((ex) => ({ ...ex, id: uid('e') })) },
        F: { titulo: 'Ficha F (Dia 6) — Legs 2 (Ênfase Posterior/Glúteos)', exercicios: baseWorkouts.C.exercicios.map((ex) => ({ ...ex, id: uid('f') })) }
      };
    }

    if (exercisesPerDay) {
      finalWorkouts = Object.fromEntries(Object.entries(finalWorkouts).map(([key, workout]) => [key, expandWorkoutExercises(workout, exercisesPerDay, styleOpts)]));
    }

    const fichaKeys = Object.keys(finalWorkouts);
    const updatedSchedule = (prev.weekSchedule || INITIAL_WEEK_SCHEDULE).map((d, idx) => {
      if (daysDetected.length > 0) {
        const dayIndex = daysDetected.indexOf(d.dia);
        if (dayIndex !== -1) {
          const fichaKey = fichaKeys[dayIndex % fichaKeys.length];
          return { ...d, treino: 'Musculação', ficha: fichaKey, foco: finalWorkouts[fichaKey].titulo };
        }
        return { ...d, treino: 'Descanso / Cardio', ficha: '-', foco: 'Recuperação ativa' };
      }
      if (freq === 6) return idx < 6 ? { ...d, treino: 'Musculação', ficha: ['A', 'B', 'C', 'D', 'E', 'F'][idx], foco: finalWorkouts[['A', 'B', 'C', 'D', 'E', 'F'][idx]].titulo } : { ...d, treino: 'Descanso', ficha: '-', foco: 'Recuperação ativa' };
      if (freq === 5) return idx < 5 ? { ...d, treino: 'Musculação', ficha: ['A', 'B', 'C', 'D', 'E'][idx], foco: finalWorkouts[['A', 'B', 'C', 'D', 'E'][idx]].titulo } : { ...d, treino: 'Descanso', ficha: '-', foco: 'Recuperação ativa' };
      if (freq === 4) {
        if (idx === 0) return { ...d, treino: 'Musculação', ficha: 'A', foco: finalWorkouts.A.titulo };
        if (idx === 1) return { ...d, treino: 'Musculação', ficha: 'B', foco: finalWorkouts.B.titulo };
        if (idx === 3) return { ...d, treino: 'Musculação', ficha: 'C', foco: finalWorkouts.C.titulo };
        if (idx === 4) return { ...d, treino: 'Musculação', ficha: 'A', foco: finalWorkouts.A.titulo };
        if (idx === 2) return { ...d, treino: 'Descanso / Cardio', ficha: '-', foco: 'Mobilidade / Core' };
      }
      if (freq === 2) {
        if (idx === 1) return { ...d, treino: 'Musculação', ficha: 'A', foco: finalWorkouts.A.titulo };
        if (idx === 4) return { ...d, treino: 'Musculação', ficha: 'B', foco: finalWorkouts.B.titulo };
        return { ...d, treino: 'Descanso / Cardio', ficha: '-', foco: 'Recuperação ativa' };
      }
      if (freq === 3) {
        if (idx === 0) return { ...d, treino: 'Musculação', ficha: 'A', foco: finalWorkouts.A.titulo };
        if (idx === 2) return { ...d, treino: 'Musculação', ficha: 'B', foco: finalWorkouts.B.titulo };
        if (idx === 4) return { ...d, treino: 'Musculação', ficha: 'C', foco: finalWorkouts.C.titulo };
        if (idx === 1 || idx === 3) return { ...d, treino: 'Descanso / Cardio', ficha: '-', foco: 'Recuperação ativa' };
      }
      return d;
    });

    const detalhes = [
      focaOmbro && 'ênfase em ombros',
      focaPeito && 'ênfase em peito',
      focaCostas && 'ênfase em costas',
      focaBracos && 'ênfase em braços',
      focaPernas && 'ênfase em pernas',
      forca && 'foco em força',
      resistencia && 'foco em resistência',
      repsTarget && `${repsTarget} reps`,
      effort.label,
      sessionMinutes && `~${sessionMinutes} min/sessão`,
      exercisesPerDay && `${exercisesPerDay} exercícios/dia`,
      evitaOmbro && 'proteção de ombro',
      evitaJoelho && 'proteção de joelho',
      evitaLombar && 'proteção de lombar',
      emCasa && 'adaptado para casa/halteres',
      daysDetected.length > 0 ? `dias: ${daysDetected.join(', ')}` : freq && `agenda ajustada para ${freq}x na semana`,
      semanas > 0 && `ciclo de ${semanas} semanas`
    ].filter(Boolean);

    return {
      updatedState: { ...prev, workouts: finalWorkouts, weekSchedule: updatedSchedule },
      resumo: `Fichas (${fichaKeys.join(', ')}) atualizadas com sucesso${detalhes.length ? ` (${detalhes.join(', ')})` : ''}.`
    };
  }

  if (tipo === 'corrida') {
    const semanas = extractWeeks(txt, 8);
    const focaPace = /pace|velocidade|rápido|rapido|tiro/.test(txt);
    const quer21k = /21k|21 km|meia/.test(txt);
    const quer10k = /10k|10 km/.test(txt);
    const quer3k = /3k|3 km/.test(txt);
    const diasDetectados = extractWeekDays(txt);
    const freqMatch = txt.match(/([2-5])\s*(x|dias|corridas)/);
    const diasEscolhidos = diasDetectados.length > 0 ? diasDetectados : freqMatch && Number(freqMatch[1]) === 2 ? ['Terça', 'Sexta'] : freqMatch && Number(freqMatch[1]) === 4 ? ['Segunda', 'Terça', 'Quinta', 'Sábado'] : ['Terça', 'Quinta', 'Sexta'];
    const alvoKm = quer21k ? 21.1 : quer10k ? 10 : quer3k ? 3 : 5;
    const parsedTargetPaceSec = parseRunningTargetPaceSec(txt, alvoKm);
    const basePaceSec = parsedTargetPaceSec || (focaPace ? 395 : 430);
    const progressRatio = (s) => (semanas === 1 ? 1 : (s - 1) / (semanas - 1));

    const newPlan = Array.from({ length: semanas }, (_, idx) => {
      const s = idx + 1;
      const p = progressRatio(s);
      const weekFactor = 1.08 - 0.08 * p;
      return diasEscolhidos.map((dia, di) => {
        const isLongo = di === diasEscolhidos.length - 1;
        const isTiro = !isLongo && di === 1 && (focaPace || Boolean(parsedTargetPaceSec));
        const baseLongo = Math.max(2.5, alvoKm * (0.55 + 0.45 * p));
        const distancia = Number(Math.min(alvoKm, isLongo ? baseLongo : baseLongo * (isTiro ? 0.65 : 0.72)).toFixed(1));
        const paceSec = isTiro ? basePaceSec * 0.9 * weekFactor : isLongo ? basePaceSec * weekFactor : basePaceSec * 1.12 * weekFactor;
        return {
          id: uid(`r-${s}-${di}`),
          semana: s,
          dia,
          tipo: isTiro ? 'Intervalado (Tiros 400m)' : isLongo ? `Longo / Simulado ${alvoKm} km` : 'Leve / Conversado',
          distancia,
          metaPace: formatPace(paceSec),
          feito: false,
          tempoReal: '',
          paceReal: ''
        };
      });
    }).flat();

    const ritmoInfo = parsedTargetPaceSec ? ` • ritmo alvo ${formatPace(basePaceSec)} (${(3600 / basePaceSec).toFixed(1)} km/h)` : '';
    return {
      updatedState: { ...prev, runningPlan: newPlan },
      resumo: `Planilha de ${semanas} ${semanas === 1 ? 'semana' : 'semanas'} criada para ${diasEscolhidos.join(', ')}${focaPace ? ' com tiros de pace' : ''} (alvo ${alvoKm} km${ritmoInfo}).`
    };
  }

  if (tipo === 'dieta') {
    const kcalMatch = txt.match(/(\d{3,4})\s*kcal/);
    const protMatch = txt.match(/(\d{2,3})\s*g\s*(de\s*)?prot/);
    const mealsMatch = txt.match(/([3-6])\s*refei/);
    const encaixeModo = /encaixe|troquei|comi|pizza|lanche|ajuste o resto/.test(txt);

    const vegano = /vegano/.test(txt);
    const vegetariano = vegano || /vegetariano|sem carne/.test(txt);
    const semLactose = vegano || /sem lactose|lactose|leite/.test(txt);
    const lowCarb = /low carb|pouco carbo/.test(txt);
    const semCarneVermelha = vegetariano || /sem carne vermelha/.test(txt);
    const baixoCusto = /barato|econ[oô]mic|baixo custo|acess[ií]vel/.test(txt);
    const janela168 = /16\/8|jejum/.test(txt);

    const blockedInfo = extractBlockedFoods(txt, vegano, vegetariano, semLactose, semCarneVermelha);
    const targets = calculatePhysiologicalTargets(prev, txt, kcalMatch, protMatch);
    const qtdRefeicoes = janela168 ? 3 : mealsMatch ? clamp(Number(mealsMatch[1]), 3, 6) : 4;

    const mealSpecs = [
      { id: 'm1', nome: janela168 ? 'Quebra de Jejum' : 'Café da Manhã', horario: janela168 ? '12:00' : '07:30', share: 0.22, mealType: janela168 ? 'principal' : 'cafe' },
      { id: 'm1b', nome: 'Colação', horario: '10:00', share: 0.1, mealType: 'lanche' },
      { id: 'm2', nome: 'Almoço', horario: '13:00', share: 0.34, mealType: 'principal' },
      { id: 'm3', nome: 'Lanche da Tarde', horario: '16:30', share: 0.18, mealType: 'lanche' },
      { id: 'm4', nome: 'Jantar', horario: '20:00', share: 0.26, mealType: 'principal' },
      { id: 'm5', nome: 'Ceia', horario: '22:00', share: 0.1, mealType: 'ceia' }
    ];

    const selectedSpecs =
      qtdRefeicoes === 3
        ? [mealSpecs[0], mealSpecs[2], mealSpecs[4]]
        : qtdRefeicoes === 4
        ? [mealSpecs[0], mealSpecs[2], mealSpecs[3], mealSpecs[4]]
        : qtdRefeicoes === 5
        ? [mealSpecs[0], mealSpecs[2], mealSpecs[3], mealSpecs[4], mealSpecs[5]]
        : mealSpecs;

    const totalShare = selectedSpecs.reduce((acc, s) => acc + s.share, 0);
    const filterOpts = { vegano, vegetariano, semLactose, semCarneVermelha, blockedInfo, baixoCusto, usedIds: new Set() };

    const prevCompletedMeals = encaixeModo ? (prev.meals || []).filter((m) => m.feita) : [];
    const completedKcal = prevCompletedMeals.reduce((acc, m) => acc + Number(m.kcal || 0), 0);
    const remainingKcal = Math.max(400, targets.kcal - completedKcal);

    const generatedMeals = selectedSpecs.map((spec) => {
      const normShare = spec.share / totalShare;
      const mealKcal = Math.round(remainingKcal * normShare);
      const mealProt = Math.round(targets.proteina * normShare);

      const pCat = pickFromCatalog('proteina', spec.mealType, filterOpts, spec.mealType === 'principal' ? 'cat-frango' : 'cat-ovo');
      const cCat = pickFromCatalog(
        lowCarb ? 'vegetal' : 'carbo',
        spec.mealType,
        filterOpts,
        spec.mealType === 'principal' ? 'cat-arroz-int' : 'cat-aveia'
      );

      let extraItem;
      if (spec.mealType === 'cafe' || spec.mealType === 'lanche') {
        const fCat = pickFromCatalog('fruta', spec.mealType, filterOpts, 'cat-banana');
        extraItem = scaleCatalogItem(fCat, mealKcal * 0.2, 0);
      } else if (spec.mealType === 'ceia') {
        const gCat = pickFromCatalog('gordura', 'ceia', filterOpts, 'cat-castanhas');
        extraItem = scaleCatalogItem(gCat, mealKcal * 0.35, 0);
      } else {
        const vCat = pickFromCatalog('vegetal', 'principal', filterOpts, 'cat-salada');
        extraItem = scaleCatalogItem(vCat, Math.max(45, mealKcal * 0.12), 0);
      }

      const protItem = scaleCatalogItem(pCat, mealKcal * 0.45, mealProt);
      const carbItem = scaleCatalogItem(cCat, mealKcal * (lowCarb ? 0.18 : 0.36), 0);

      const alimentos = [protItem, carbItem, extraItem];
      return {
        id: spec.id,
        nome: spec.nome,
        horario: spec.horario,
        feita: false,
        alimentos,
        kcal: alimentos.reduce((acc, it) => acc + Number(it.kcal || 0), 0),
        proteina: Math.round(alimentos.reduce((acc, it) => acc + Number(it.p || 0), 0))
      };
    });

    const finalMeals = encaixeModo && prevCompletedMeals.length > 0
      ? [...prevCompletedMeals, ...generatedMeals.slice(0, Math.max(1, qtdRefeicoes - prevCompletedMeals.length))]
      : generatedMeals;

    const totalKcalCalc = finalMeals.reduce((acc, m) => acc + Number(m.kcal || 0), 0);
    const totalProtCalc = Math.round(finalMeals.reduce((acc, m) => acc + Number(m.p || m.proteina || 0), 0));
    const totalCarboCalc = Math.round(finalMeals.reduce((acc, m) => acc + (m.alimentos || []).reduce((a, it) => a + Number(it.c || 0), 0), 0));
    const totalGordCalc = Math.round(finalMeals.reduce((acc, m) => acc + (m.alimentos || []).reduce((a, it) => a + Number(it.g || 0), 0), 0));

    const saldoCalorico = totalKcalCalc - targets.tdee;
    const saldoPct = targets.tdee > 0 ? Math.round((saldoCalorico / targets.tdee) * 100) : 0;
    const modoSaldo = saldoCalorico < -50 ? 'deficit' : saldoCalorico > 50 ? 'superavit' : 'manutencao';

    const alerts = [];
    if (totalKcalCalc < targets.tdee - 750) alerts.push('déficit agressivo');
    if (totalProtCalc < Math.round(targets.peso * 1.4)) alerts.push('proteína abaixo do ideal');

    const saldoLabel =
      modoSaldo === 'deficit'
        ? `déficit de ${Math.abs(saldoCalorico)} kcal (${saldoPct}%)`
        : modoSaldo === 'superavit'
        ? `superávit de ${saldoCalorico} kcal (+${saldoPct}%)`
        : 'manutenção calórica';

    const tags = [
      `ofertado ${totalKcalCalc} kcal`,
      `P: ${totalProtCalc}g • C: ${totalCarboCalc}g • G: ${totalGordCalc}g`,
      `TMB ~${targets.bmr} kcal • Atividades ~${targets.totalAtividadesDia} kcal/dia (Musc ~${targets.musculacaoKcalDia} + Corrida ~${targets.corridaKcalDia})`,
      saldoLabel,
      `${finalMeals.length} refeições`,
      encaixeModo && 'encaixe preservando feitas',
      janela168 && 'janela 16/8',
      vegano && 'vegano',
      vegetariano && !vegano && 'vegetariano',
      semLactose && !vegano && 'sem lactose',
      lowCarb && 'low carb',
      semCarneVermelha && !vegetariano && 'sem carne vermelha',
      baixoCusto && 'baixo custo',
      ...alerts.map((a) => `alerta: ${a}`)
    ].filter(Boolean);

    const updatedShopping = buildShoppingFromMeals(finalMeals, prev.shoppingList);

    return {
      updatedState: {
        ...prev,
        dietTargets: {
          kcal: totalKcalCalc,
          proteina: totalProtCalc,
          carbo: totalCarboCalc,
          gordura: totalGordCalc,
          bmr: targets.bmr,
          gastoAtividades: targets.totalAtividadesDia,
          corridaKcalDia: targets.corridaKcalDia,
          musculacaoKcalDia: targets.musculacaoKcalDia,
          tdee: targets.tdee,
          saldoCalorico,
          saldoPct,
          modoSaldo
        },
        meals: finalMeals,
        shoppingList: updatedShopping
      },
      resumo: `Cardápio recalculado (TDEE ~${targets.tdee} kcal): ${tags.join(' • ')}.`
    };
  }

  return { updatedState: prev, resumo: 'Alteração aplicada.' };
}

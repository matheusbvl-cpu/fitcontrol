import { INITIAL_WEEK_SCHEDULE } from '../data/initialData';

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
  const leve = (!intenso && ((rpe !== null && rpe <= 6.5) || /leve|suave|recupera[cç][aã]o|iniciante/i.test(txt)));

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
  if (explicitMatch) {
    return clamp(Number(explicitMatch[1]), 3, 12);
  }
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
    if (mins >= 3 && mins <= 12 && secs < 60) {
      return mins * 60 + secs;
    }
  }

  const speedMatch = txt.match(/(\d{1,2}(?:[.,]\d)?)\s*km\s*\/?\s*h/i);
  if (speedMatch) {
    const speed = Number(speedMatch[1].replace(',', '.'));
    if (speed > 3 && speed < 26) {
      return 3600 / speed;
    }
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

  if (effort?.ateFalha) {
    descanso = '90s';
  } else if (effort?.intenso && descanso === '45s') {
    descanso = '60s';
  } else if (effort?.leve) {
    descanso = '45s';
  }

  if (sessionMinutes && sessionMinutes <= 40) {
    descanso = '45s';
  }

  if (evitaOmbro && /desenvolvimento|elevação lateral|remada alta|supino/i.test(nome)) {
    if (/desenvolvimento/i.test(nome)) nome = 'Elevação frontal neutra no cabo';
    else if (/supino/i.test(nome)) nome = 'Crucifixo na máquina (amplitude curta)';
    else if (/remada alta/i.test(nome)) nome = 'Face pull leve';
  }

  if (evitaJoelho && /agachamento|leg press|afundo|extensora/i.test(nome)) {
    nome = 'Elevação pélvica na máquina';
  }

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
    if (titleLower.includes('costa') || titleLower.includes('pull')) {
      muscles.push('Dorsais', 'Costas médias', 'Bíceps', 'Posterior de ombro');
    } else if (titleLower.includes('perna') || titleLower.includes('leg')) {
      muscles.push('Quadríceps / Glúteos', 'Posterior de coxa', 'Quadríceps', 'Panturrilha');
    } else if (titleLower.includes('ombro')) {
      muscles.push('Ombros', 'Deltoide lateral', 'Posterior de ombro');
    } else {
      muscles.push('Peitoral', 'Peitoral superior', 'Ombros', 'Tríceps');
    }
  }

  const allBankMuscles = Object.keys(EXERCISE_BANK);
  const pool = [...muscles, ...allBankMuscles.filter((m) => !muscles.includes(m))];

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
        if (opts.emCasa && /máquina|polia|crossover|leg press|hack|scott|graviton/i.test(c.nome)) {
          return false;
        }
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
    } else {
      const fallbackName = `Variação ${list.length + 1} (${m})`;
      if (!seen.has(fallbackName.toLowerCase())) {
        seen.add(fallbackName.toLowerCase());
        list.push(
          applyWorkoutStyle(
            {
              id: uid('extra'),
              nome: fallbackName,
              series: '3x10-12',
              descanso: '60s',
              musculo: m,
              carga: '',
              feito: false,
              url: `https://www.hipertrofia.org/blog/?s=${encodeURIComponent(m)}`
            },
            opts
          )
        );
      }
    }
  }

  return {
    ...workout,
    exercicios: list.slice(0, targetCount)
  };
}

export function generateContextualExercise(currentWorkout, aiHistory = []) {
  const existing = currentWorkout?.exercicios || [];
  const existingNames = new Set(existing.map((e) => (e.nome || '').trim().toLowerCase()));
  const titleLower = (currentWorkout?.titulo || '').toLowerCase();
  const recentWorkoutPrompt =
    (aiHistory || []).find((h) => h.tipo === 'treino')?.texto?.toLowerCase() || '';

  const muscleCounts = {};
  for (const ex of existing) {
    if (ex.musculo) {
      muscleCounts[ex.musculo] = (muscleCounts[ex.musculo] || 0) + 1;
    }
  }

  let candidateMuscles = Object.keys(muscleCounts).sort((a, b) => muscleCounts[a] - muscleCounts[b]);
  if (candidateMuscles.length === 0) {
    if (titleLower.includes('costa') || titleLower.includes('pull')) {
      candidateMuscles = ['Dorsais', 'Costas médias', 'Bíceps'];
    } else if (titleLower.includes('perna') || titleLower.includes('leg')) {
      candidateMuscles = ['Quadríceps / Glúteos', 'Posterior de coxa', 'Panturrilha'];
    } else {
      candidateMuscles = ['Peitoral', 'Ombros', 'Tríceps'];
    }
  }

  const prefersHome = recentWorkoutPrompt.includes('casa') || recentWorkoutPrompt.includes('halter');
  const commonSeries = existing[0]?.series || '3x10-12';
  const commonRest = existing[0]?.descanso || '60s';

  for (const m of candidateMuscles) {
    const options = EXERCISE_BANK[m] || [];
    const available = options.filter((o) => !existingNames.has(o.nome.toLowerCase()));
    const chosen =
      available.find((o) =>
        prefersHome ? /halter|flexão|búlgaro|unilateral/i.test(o.nome) : true
      ) || available[0];
    if (chosen) {
      return {
        nome: chosen.nome,
        series: chosen.series || commonSeries,
        descanso: chosen.descanso || commonRest,
        musculo: chosen.musculo || m,
        carga: ''
      };
    }
  }

  const fallbackMuscle = candidateMuscles[0] || 'Geral';
  return {
    nome: `Variação complementar (${fallbackMuscle})`,
    series: commonSeries,
    descanso: commonRest,
    musculo: fallbackMuscle,
    carga: ''
  };
}

export function applySmartAiRequest(prev, tipo, rawText) {
  const txt = (rawText || '').toLowerCase();

  if (tipo === 'treino') {
    const focaOmbro = txt.includes('ombro');
    const focaPeito = txt.includes('peito') || txt.includes('peitoral');
    const focaCostas = txt.includes('costa') || txt.includes('dorsal');
    const focaBracos =
      txt.includes('braço') ||
      txt.includes('braco') ||
      txt.includes('bíceps') ||
      txt.includes('biceps') ||
      txt.includes('tríceps') ||
      txt.includes('triceps');
    const focaPernas =
      txt.includes('perna') ||
      txt.includes('coxa') ||
      txt.includes('glúteo') ||
      txt.includes('gluteo');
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

    const styleOpts = {
      forca,
      resistencia,
      evitaOmbro,
      evitaJoelho,
      evitaLombar,
      repsTarget,
      effort,
      sessionMinutes,
      emCasa
    };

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

    const freqMatch = txt.match(/([2-6])\s*x|([2-6])\s*dias/);
    const freq = freqMatch ? Number(freqMatch[1] || freqMatch[2]) : null;

    let finalWorkouts = baseWorkouts;

    if (freq === 2) {
      finalWorkouts = {
        A: { ...baseWorkouts.A, titulo: 'Ficha A (Dia 1) — Superior / Full A (IA)' },
        B: { ...baseWorkouts.C, titulo: 'Ficha B (Dia 2) — Inferior / Full B (IA)' }
      };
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
        D: {
          titulo: 'Ficha D (Dia 4) — Push 2 (Ênfase Ombros/Peito)',
          exercicios: baseWorkouts.A.exercicios.map((ex) => ({ ...ex, id: uid('d') }))
        },
        E: {
          titulo: 'Ficha E (Dia 5) — Pull 2 (Ênfase Dorsais/Bíceps)',
          exercicios: baseWorkouts.B.exercicios.map((ex) => ({ ...ex, id: uid('e') }))
        },
        F: {
          titulo: 'Ficha F (Dia 6) — Legs 2 (Ênfase Posterior/Glúteos)',
          exercicios: baseWorkouts.C.exercicios.map((ex) => ({ ...ex, id: uid('f') }))
        }
      };
    }

    if (exercisesPerDay) {
      finalWorkouts = Object.fromEntries(
        Object.entries(finalWorkouts).map(([key, workout]) => [
          key,
          expandWorkoutExercises(workout, exercisesPerDay, styleOpts)
        ])
      );
    }

    const fichaKeys = Object.keys(finalWorkouts);
    const updatedSchedule = (prev.weekSchedule || INITIAL_WEEK_SCHEDULE).map((d, idx) => {
      if (freq === 6) {
        const map6 = ['A', 'B', 'C', 'D', 'E', 'F'];
        if (idx < 6) {
          const k = map6[idx];
          return { ...d, treino: 'Musculação', ficha: k, foco: finalWorkouts[k].titulo };
        }
        return { ...d, treino: 'Descanso', ficha: '-', foco: 'Recuperação ativa' };
      }
      if (freq === 5) {
        const map5 = ['A', 'B', 'C', 'D', 'E'];
        if (idx < 5) {
          const k = map5[idx];
          return { ...d, treino: 'Musculação', ficha: k, foco: finalWorkouts[k].titulo };
        }
        return { ...d, treino: 'Descanso', ficha: '-', foco: 'Recuperação ativa' };
      }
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
      freq && `agenda ajustada para ${freq}x na semana`,
      semanas > 0 && `ciclo de ${semanas} semanas`
    ].filter(Boolean);

    return {
      updatedState: { ...prev, workouts: finalWorkouts, weekSchedule: updatedSchedule },
      resumo: `Fichas (${fichaKeys.join(', ')}) atualizadas com sucesso${detalhes.length ? ` (${detalhes.join(', ')})` : ''}.`
    };
  }

  if (tipo === 'corrida') {
    const semanas = extractWeeks(txt, 8);
    const focaPace = txt.includes('pace') || txt.includes('velocidade') || txt.includes('rápido') || txt.includes('rapido') || txt.includes('tiro');
    const quer21k = txt.includes('21k') || txt.includes('21 km') || txt.includes('meia');
    const quer10k = txt.includes('10k') || txt.includes('10 km');
    const quer3k = txt.includes('3k') || txt.includes('3 km');
    const diasMap = [
      { key: 'seg', label: 'Segunda' }, { key: 'ter', label: 'Terça' }, { key: 'qua', label: 'Quarta' },
      { key: 'qui', label: 'Quinta' }, { key: 'sex', label: 'Sexta' }, { key: 'sáb', label: 'Sábado' },
      { key: 'sab', label: 'Sábado' }, { key: 'dom', label: 'Domingo' }
    ];
    const diasDetectados = [];
    diasMap.forEach(({ key, label }) => {
      if (txt.includes(key) && !diasDetectados.includes(label)) diasDetectados.push(label);
    });
    const freqMatch = txt.match(/([2-5])\s*(x|dias|corridas)/);
    const diasEscolhidos =
      diasDetectados.length > 0
        ? diasDetectados
        : freqMatch && Number(freqMatch[1]) === 2
        ? ['Terça', 'Sexta']
        : freqMatch && Number(freqMatch[1]) === 4
        ? ['Segunda', 'Terça', 'Quinta', 'Sábado']
        : ['Terça', 'Quinta', 'Sexta'];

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
        const distancia = Number(
          Math.min(alvoKm, isLongo ? baseLongo : baseLongo * (isTiro ? 0.65 : 0.72)).toFixed(1)
        );
        const paceSec = isTiro
          ? basePaceSec * 0.9 * weekFactor
          : isLongo
          ? basePaceSec * weekFactor
          : basePaceSec * 1.12 * weekFactor;

        return {
          id: uid(`r-${s}-${di}`),
          semana: s,
          dia,
          tipo: isTiro
            ? 'Intervalado (Tiros 400m)'
            : isLongo
            ? `Longo / Simulado ${alvoKm} km`
            : 'Leve / Conversado',
          distancia,
          metaPace: formatPace(paceSec),
          feito: false,
          tempoReal: '',
          paceReal: ''
        };
      });
    }).flat();

    const ritmoInfo = parsedTargetPaceSec
      ? ` • ritmo alvo ${formatPace(basePaceSec)} (${(3600 / basePaceSec).toFixed(1)} km/h)`
      : '';

    return {
      updatedState: { ...prev, runningPlan: newPlan },
      resumo: `Planilha de ${semanas} ${semanas === 1 ? 'semana' : 'semanas'} criada para ${diasEscolhidos.join(', ')}${focaPace ? ' com tiros de pace' : ''} (alvo ${alvoKm} km${ritmoInfo}).`
    };
  }

  if (tipo === 'dieta') {
    const kcalMatch = txt.match(/(\d{3,4})\s*kcal/);
    const protMatch = txt.match(/(\d{2,3})\s*g\s*(de\s*)?prot/);
    const mealsMatch = txt.match(/([3-6])\s*refei/);
    const secar = txt.includes('secar') || txt.includes('emagrecer') || txt.includes('déficit') || txt.includes('deficit') || txt.includes('cutting');
    const ganhar = txt.includes('ganhar') || txt.includes('massa') || txt.includes('hipertrofia') || txt.includes('bulking');
    const semLactose = txt.includes('lactose') || txt.includes('leite');
    const lowCarb = txt.includes('low carb') || txt.includes('pouco carbo');
    const vegetariano = txt.includes('vegetariano') || txt.includes('sem carne');
    const semCarneVermelha = !vegetariano && (txt.includes('sem carne vermelha') || txt.includes('frango') || txt.includes('peixe'));

    const novaMetaKcal = kcalMatch ? Number(kcalMatch[1]) : secar ? 1850 : ganhar ? 2600 : 2100;
    const novaMetaProt = protMatch ? Number(protMatch[1]) : ganhar ? 170 : 150;
    const fator = novaMetaKcal / 2100;

    const baseMeals = [
      {
        id: 'm1', nome: 'Café da Manhã', horario: '07:30',
        alimentos: [
          { id: uid('al'), nome: '3 ovos mexidos', kcal: 215, p: 19, c: 2, g: 15, categoria: 'proteina' },
          { id: uid('al'), nome: lowCarb ? '1/2 abacate (80 g)' : '2 fatias de pão 100% integral', kcal: Math.round((lowCarb ? 130 : 140) * fator), p: lowCarb ? 2 : 6, c: lowCarb ? 6 : 24, g: lowCarb ? 12 : 2, categoria: lowCarb ? 'gordura' : 'carbo' },
          { id: uid('al'), nome: semLactose ? '1 maçã média + café preto' : '150 g iogurte natural + café', kcal: 105, p: semLactose ? 1 : 7, c: 20, g: 1, categoria: 'fruta' }
        ]
      },
      {
        id: 'm2', nome: 'Almoço', horario: '12:30',
        alimentos: [
          { id: uid('al'), nome: vegetariano ? `${Math.round(160 * fator)} g tofu firme grelhado` : `${Math.round(160 * fator)} g peito de frango ou tilápia grelhada`, kcal: Math.round(250 * fator), p: Math.round(42 * fator), c: 0, g: 5, categoria: 'proteina' },
          { id: uid('al'), nome: lowCarb ? 'Legumes assados no azeite (200 g)' : `${Math.round(160 * fator)} g arroz integral ou mandioca`, kcal: Math.round((lowCarb ? 140 : 210) * fator), p: 4, c: lowCarb ? 16 : Math.round(44 * fator), g: lowCarb ? 8 : 1, categoria: 'carbo' },
          { id: uid('al'), nome: '100 g feijão + salada verde com azeite', kcal: 165, p: 4, c: 16, g: 10, categoria: 'gordura' }
        ]
      },
      {
        id: 'm3', nome: 'Lanche da Tarde', horario: '16:30',
        alimentos: [
          { id: uid('al'), nome: semLactose || vegetariano ? '1 scoop proteína vegetal / isolada' : '1 scoop whey protein', kcal: 120, p: 24, c: 3, g: 1, categoria: 'proteina' },
          { id: uid('al'), nome: lowCarb ? '20 g castanhas / nozes' : '1 banana prata', kcal: lowCarb ? 130 : 95, p: lowCarb ? 3 : 1, c: lowCarb ? 3 : 24, g: lowCarb ? 13 : 0, categoria: lowCarb ? 'gordura' : 'fruta' },
          { id: uid('al'), nome: lowCarb ? '100 g morango' : '40 g aveia em flocos', kcal: lowCarb ? 50 : Math.round(150 * fator), p: lowCarb ? 1 : 5, c: lowCarb ? 12 : Math.round(27 * fator), g: lowCarb ? 0 : 3, categoria: 'carbo' }
        ]
      },
      {
        id: 'm4', nome: 'Jantar', horario: '20:30',
        alimentos: [
          { id: uid('al'), nome: vegetariano ? 'Omelete de 3 ovos + 60 g grão-de-bico' : semCarneVermelha ? '160 g tilápia grelhada' : `${Math.round(150 * fator)} g patinho moído ou omelete`, kcal: Math.round((semCarneVermelha ? 210 : 280) * fator), p: Math.round(35 * fator), c: 0, g: semCarneVermelha ? 4 : 14, categoria: 'proteina' },
          { id: uid('al'), nome: lowCarb ? 'Mix de abobrinha e brócolis (200 g)' : `${Math.round(180 * fator)} g batata-doce cozida`, kcal: Math.round((lowCarb ? 75 : 160) * fator), p: 3, c: lowCarb ? 14 : Math.round(36 * fator), g: 0, categoria: 'carbo' },
          { id: uid('al'), nome: 'Salada verde + 1 col. azeite', kcal: 110, p: 1, c: 6, g: 9, categoria: 'vegetal' }
        ]
      }
    ];

    const qtdRefeicoes = mealsMatch ? clamp(Number(mealsMatch[1]), 3, 6) : 4;
    const mealsList = baseMeals.slice(0, Math.min(4, qtdRefeicoes));
    if (qtdRefeicoes >= 5) {
      mealsList.push({
        id: 'm5', nome: 'Ceia', horario: '22:00',
        alimentos: [
          { id: uid('al'), nome: semLactose ? '20 g castanhas + chá' : '150 g iogurte natural sem açúcar', kcal: 120, p: semLactose ? 3 : 8, c: 7, g: 7, categoria: 'proteina' }
        ]
      });
    }
    if (qtdRefeicoes === 6) {
      mealsList.splice(1, 0, {
        id: 'm1b', nome: 'Colação', horario: '10:00',
        alimentos: [
          { id: uid('al'), nome: '1 fruta média + 15 g castanhas', kcal: 150, p: 3, c: 18, g: 8, categoria: 'fruta' }
        ]
      });
    }

    const newMeals = mealsList.map((m) => ({
      ...m,
      feita: false,
      kcal: m.alimentos.reduce((acc, it) => acc + Number(it.kcal || 0), 0),
      proteina: Math.round(m.alimentos.reduce((acc, it) => acc + Number(it.p || 0), 0))
    }));

    const tags = [
      `${novaMetaKcal} kcal`,
      `${novaMetaProt} g proteína`,
      `${newMeals.length} refeições`,
      vegetariano && 'vegetariano',
      semLactose && 'sem lactose',
      lowCarb && 'low carb',
      semCarneVermelha && 'sem carne vermelha'
    ].filter(Boolean);

    return {
      updatedState: { ...prev, dietTargets: { kcal: novaMetaKcal, proteina: novaMetaProt }, meals: newMeals },
      resumo: `Cardápio recalculado com sucesso: ${tags.join(' • ')}.`
    };
  }

  return { updatedState: prev, resumo: 'Alteração aplicada.' };
}

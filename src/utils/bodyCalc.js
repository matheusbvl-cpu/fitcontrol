export function calcNavyBf(profile, log) {
  if (!log) return null;
  if (log.bfManual !== '' && log.bfManual != null && !isNaN(Number(log.bfManual))) {
    return Number(log.bfManual).toFixed(1);
  }
  const h = Number(profile?.alturaCm || 0);
  const waist = Number(log.cintura);
  const neck = Number(log.pescoco);
  const hip = Number(log.quadril);
  if (!waist || !neck || !h) return null;
  if (profile?.sexo === 'F') {
    if (!hip) return null;
    const val = 163.205 * Math.log10(waist + hip - neck) - 97.684 * Math.log10(h) - 78.387;
    return val > 0 ? val.toFixed(1) : null;
  }
  if (waist <= neck) return null;
  const val = 86.01 * Math.log10(waist - neck) - 70.041 * Math.log10(h) + 36.76;
  return val > 0 ? val.toFixed(1) : null;
}

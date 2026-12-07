// Reference Epoch: J2000.0 = 2000-01-01T12:00:00Z
export const J2000_UTC_MS = Date.UTC(2000, 0, 1, 12, 0, 0);
const MS_PER_DAY = 86_400_000;

export function formatSimDate(daysSinceJ2000) {
  const date = new Date(J2000_UTC_MS + daysSinceJ2000 * MS_PER_DAY);
  const year = date.getUTCFullYear();
  const month = date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${month} ${day}, ${year}`;
}

export function formatSimDateISO(daysSinceJ2000) {
  const date = new Date(J2000_UTC_MS + daysSinceJ2000 * MS_PER_DAY);
  const year = String(Math.max(1900, Math.min(2199, date.getUTCFullYear()))).padStart(4, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayDaysSinceJ2000() {
  return (Date.now() - J2000_UTC_MS) / MS_PER_DAY;
}

export function dateToDaysSinceJ2000(isoDateStr) {
  if (!isoDateStr || typeof isoDateStr !== 'string') return null;
  const parts = isoDateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return null;
  const utcMs = Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
  if (Number.isNaN(utcMs)) return null;
  return (utcMs - J2000_UTC_MS) / MS_PER_DAY;
}

export function formatNumber(value, decimals = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function formatOrbitalPeriod(days) {
  if (!days || days <= 0) return '—';
  if (days < 730) {
    return `${formatNumber(days, 2)} Earth days`;
  }
  const years = days / 365.256;
  return `${formatNumber(years, 2)} Earth years (${formatNumber(days, 0)} d)`;
}

export function formatRotationPeriod(hours, isRetrograde = false) {
  if (hours === null || hours === undefined) return '—';
  const absH = Math.abs(hours);
  const dir = isRetrograde ? ' (retrograde)' : '';
  if (absH >= 48) {
    return `${formatNumber(absH / 24, 2)} Earth days${dir}`;
  }
  return `${formatNumber(absH, 2)} hours${dir}`;
}

export function formatSpeedLabel(daysPerSecond) {
  if (daysPerSecond < 1) {
    return `${formatNumber(daysPerSecond * 24, 1)} hrs/s`;
  }
  if (daysPerSecond < 365) {
    return `${formatNumber(daysPerSecond, 1)} days/s`;
  }
  return `${formatNumber(daysPerSecond / 365.25, 2)} yrs/s`;
}

export function celsiusToKelvin(c) {
  return Math.round(c + 273.15);
}

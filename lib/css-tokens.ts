export type CanvasPalette = {
  accent: string;
  accentRgb: string;
  foregroundRgb: string;
  mutedRgb: string;
  card: string;
  success: string;
  successRgb: string;
  destructive: string;
};

export function toRgbTriplet(color: string, fallback: string): string {
  const c = color.trim();
  if (c.startsWith('#')) {
    const hex = c.slice(1);
    const full =
      hex.length === 3
        ? hex
          .split('')
          .map((ch) => ch + ch)
          .join('')
        : hex;
    if (full.length >= 6) {
      const r = parseInt(full.slice(0, 2), 16);
      const g = parseInt(full.slice(2, 4), 16);
      const b = parseInt(full.slice(4, 6), 16);
      if ([r, g, b].every(Number.isFinite)) return `${r}, ${g}, ${b}`;
    }
  }
  const rgbMatch = c.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (rgbMatch) {
    return `${Math.round(Number(rgbMatch[1]))}, ${Math.round(Number(rgbMatch[2]))}, ${Math.round(Number(rgbMatch[3]))}`;
  }
  return fallback;
}

export function readCanvasPalette(): CanvasPalette {
  const styles = getComputedStyle(document.documentElement);
  const get = (name: string, fb: string) => styles.getPropertyValue(name).trim() || fb;

  const isDark = document.documentElement.classList.contains('dark');
  const accent = get('--tech-accent', isDark ? '#FB923C' : '#9A3412');
  const foreground = get('--foreground', isDark ? '#F2EFE8' : '#1B1A17');
  const mutedForeground = get('--muted-foreground', isDark ? '#B3AFA6' : '#4E4B45');
  const card = get('--card', isDark ? '#1B1914' : '#FCFBF8');
  const success = get('--chart-3', isDark ? '#10b981' : '#047857');
  const destructive = get('--destructive', isDark ? '#F87171' : '#B91C1C');

  return {
    accent,
    accentRgb: toRgbTriplet(accent, isDark ? '251, 146, 60' : '154, 52, 18'),
    foregroundRgb: toRgbTriplet(foreground, isDark ? '242, 239, 232' : '27, 26, 23'),
    mutedRgb: toRgbTriplet(mutedForeground, isDark ? '179, 175, 166' : '78, 75, 69'),
    card,
    success,
    successRgb: toRgbTriplet(success, isDark ? '16, 185, 129' : '4, 120, 87'),
    destructive,
  };
}

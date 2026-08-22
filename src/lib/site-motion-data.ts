export const REGION_COLOR: Record<string, string> = {
  Norte: "#0E8A4F",
  Nordeste: "#F2B705",
  "Centro-Oeste": "#EE7623",
  Sudeste: "#1B3A93",
  Sul: "#B8503C",
};

const TEAM_NAMES = [
  "Quero-Quero", "Jacarandá", "Araponga", "Caiçara", "Sertão Bots", "Curupira",
  "Maracatu", "Tuiuiú", "Pampa", "Vaga-lume", "Guará", "Boto", "Cerrado", "Ipê", "Onça",
];

export function teamsOf(sig: string) {
  const seed = sig.charCodeAt(0) * 31 + sig.charCodeAt(1);
  return [0, 1, 2].map((i) => ({
    n: 4000 + (seed * (i + 3)) % 5000,
    name: TEAM_NAMES[(seed + i * 5) % TEAM_NAMES.length]!,
  }));
}


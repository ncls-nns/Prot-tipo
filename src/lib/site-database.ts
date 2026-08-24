import { SEED_TEAMS, type TeamCompetition } from "./team-data";

export type TeamRecord = {
  id: string; number?: string; name: string; competition: TeamCompetition; country: string; state: string; city: string; institution?: string;
  rookieYear?: number; logoUrl?: string; sourceUrl?: string; source: "tba" | "site"; sourceId?: string;
  status: "approved" | "pending"; lastVerifiedAt?: string; updatedAt: string;
};

export type TeamProfile = {
  teamId: string;
  slug: string;
  tagline: string;
  about: string;
  story: string;
  areas: string[];
  projects: string[];
  achievements: string[];
  awards: Array<string | { year: number; event: string; name: string }>;
  robot?: { name?: string; description?: string; imageUrl?: string };
  website?: string;
  instagram?: string;
  youtube?: string;
  contact?: string;
  recruitment?: { title: string; description: string; areas: string[]; deadline?: string; link?: string };
  verified: boolean;
  updatedAt: string;
};

export type ChangeRequest = {
  id: string;
  teamId: string;
  teamName: string;
  requester: string;
  email: string;
  message: string;
  createdAt: string;
  status: "pending" | "reviewed";
};

export type TeamApplication = Omit<TeamRecord, "id" | "status" | "source" | "updatedAt"> & { responsible: string; email: string; message?: string };
const DB_KEY = "robohub-brasil-db-v3";
const PROFILE_KEY = "robohub-brasil-profiles-v1";
const CHANGE_REQUEST_KEY = "robohub-brasil-change-requests-v1";

function mergeSeedTeams(stored: TeamRecord[]): TeamRecord[] {
  const byId = new Map(stored.map((team) => [team.id, team]));
  for (const seed of SEED_TEAMS) {
    const current = byId.get(seed.id);
    byId.set(seed.id, current?.status === "pending" ? current : { ...seed });
  }
  return [...byId.values()];
}
function readDb(): TeamRecord[] {
  if (typeof window === "undefined") return SEED_TEAMS as TeamRecord[];
  try {
    const raw = window.localStorage.getItem(DB_KEY);
    if (!raw) { const initial = [...SEED_TEAMS] as TeamRecord[]; window.localStorage.setItem(DB_KEY, JSON.stringify(initial)); return initial; }
    const parsed = JSON.parse(raw);
    const merged = Array.isArray(parsed) ? mergeSeedTeams(parsed) : ([...SEED_TEAMS] as TeamRecord[]);
    window.localStorage.setItem(DB_KEY, JSON.stringify(merged));
    return merged;
  } catch { return SEED_TEAMS as TeamRecord[]; }
}
function writeDb(teams: TeamRecord[]) { if (typeof window !== "undefined") window.localStorage.setItem(DB_KEY, JSON.stringify(teams)); }
export function getTeams(): TeamRecord[] { return readDb().filter((team) => team.status === "approved"); }
export function getPendingTeams(): TeamRecord[] { return readDb().filter((team) => team.status === "pending"); }
export function getTeamsByState(state: string): TeamRecord[] { return getTeams().filter((team) => team.state === state); }
export function getTeamsByStateAndCompetition(state: string, competition: TeamCompetition): TeamRecord[] { return getTeams().filter((team) => team.state === state && team.competition === competition); }
export function saveTeamApplication(application: TeamApplication): TeamRecord {
  const teams = readDb();
  const team: TeamRecord = { id: `site-${Date.now()}`, ...application, source: "site", status: "pending", updatedAt: new Date().toISOString() };
  teams.push(team); writeDb(teams); return team;
}
export function getTeamStats() { const teams = getTeams(); return { total: teams.length, states: new Set(teams.map((team) => team.state)).size, competitions: new Set(teams.map((team) => team.competition)).size }; }


const GC_PROFILE: TeamProfile = {
  teamId: "frc-11105", slug: "gc-4-tomorrow",
  tagline: "Tecnologia, impacto e pessoas construindo o próximo passo.",
  about: "A GC 4 Tomorrow é uma equipe de FRC de Porto Alegre, formada no Instituto Caldeira, que conecta estudantes, mentores, parceiros e comunidade por meio da robótica e da aprendizagem prática.",
  story: "Este perfil reúne as informações públicas da equipe em um único espaço para quem já conhece a robótica e para quem está chegando agora. Novas informações podem ser enviadas para revisão do RoboHub.",
  areas: ["Mecânica", "Programação", "Elétrica", "Design", "Marketing", "Gestão"],
  projects: ["Desenvolvimento de robôs para a FIRST Robotics Competition", "Ações de divulgação e educação em robótica", "Projetos de impacto e conexão com a comunidade"],
  achievements: [],
  awards: [
    { year: 2026, event: "Regional Brazil - Festival SESI de Educação", name: "Rookie All Star Award" }
  ],
  robot: { name: "Robô da temporada", description: "A equipe ainda não publicou os detalhes do robô desta temporada." },
  instagram: "https://www.instagram.com/gc4tomorrow/",
  verified: true, updatedAt: "2026-08-23T00:00:00.000Z"
};

const SEEDED_AWARDS: Record<string, Array<{year:number; event:string; name:string}>> = {
  "frc-1156": [
    {year:2026,event:"FIRST Championship - Daly Division",name:"Championship Division Finalist"},
    {year:2026,event:"Gotham Regional",name:"Regional FIRST Impact Award"},
    {year:2026,event:"Gotham Regional",name:"Regional Winners"},
    {year:2026,event:"Regional Brazil - SESI OSASCO",name:"Regional Engineering Inspiration Award sponsored by SpaceX"},
    {year:2026,event:"Regional Brazil - SESI OSASCO",name:"FIRST Leadership Award Finalist (Klaus K)"},
    {year:2026,event:"Regional Brazil - SESI OSASCO",name:"Regional Winners"},
    {year:2026,event:"Regional Brazil - Festival SESI de Educação",name:"Volunteer of the Year (Filipe Ghesla)"},
    {year:2026,event:"Regional Brazil - Festival SESI de Educação",name:"Regional Winners"},
    {year:2026,event:"Regional Brazil - Festival SESI de Educação",name:"Innovation in Control Award sponsored by nVent"},
    {year:2025,event:"Einstein Field",name:"FIRST Impact Award Finalist"},
    {year:2025,event:"Regional Brazil - São Paulo",name:"Regional Winners"},
    {year:2025,event:"Regional Brazil - São Paulo",name:"Industrial Design Award sponsored by General Motors"},
    {year:2025,event:"Regional Brazil - Brasilia",name:"Regional FIRST Impact Award"},
    {year:2024,event:"Iowa Regional",name:"Excellence in Engineering Award"},
    {year:2024,event:"Brazil Regional",name:"Regional Winners"},
    {year:2024,event:"Brazil Regional",name:"Autonomous Award"},
    {year:2023,event:"Newton Division",name:"Engineering Inspiration Award"},
    {year:2023,event:"Brazil Regional",name:"Regional Winners"},
    {year:2023,event:"Brazil Regional",name:"Industrial Design Award sponsored by General Motors"},
    {year:2022,event:"Orlando Regional",name:"Regional Chairman's Award"},
    {year:2022,event:"Orlando Regional",name:"FIRST Dean's List Finalist Award (Isabela Silva)"},
    {year:2021,event:"FIRST Robotics Competition Championship Level Awards Only Event",name:"Chairman's Award Finalist"},
    {year:2021,event:"Caribbean & South American Region Awards Event",name:"Regional Chairman's Award"},
    {year:2021,event:"Caribbean & South American Region Awards Event",name:"Woodie Flowers Finalist Award (Bruno Nunes Toso)"},
    {year:2021,event:"Rubidium Group - INFINITE RECHARGE At Home Challenge",name:"Industrial Design Award sponsored by General Motors"},
    {year:2020,event:"Hudson Valley Regional (Cancelled)",name:"Regional Chairman's Award"},
    {year:2020,event:"Hudson Valley Regional (Cancelled)",name:"FIRST Dean's List Finalist Award (Aline Zarpellon)"},
    {year:2019,event:"Hudson Valley Regional",name:"Regional Chairman's Award"},
    {year:2018,event:"Iowa Regional",name:"Regional Winners"},
    {year:2018,event:"Iowa Regional",name:"Gracious Professionalism Award sponsored by Johnson & Johnson"},
    {year:2018,event:"New York Tech Valley Regional",name:"Regional Chairman's Award"},
    {year:2018,event:"New York Tech Valley Regional",name:"Regional Winners"},
    {year:2017,event:"SBPLI Long Island Regional",name:"Regional Winners"},
    {year:2017,event:"SBPLI Long Island Regional",name:"Entrepreneurship Award sponsored by Kleiner Perkins Caufield and Byers"},
    {year:2017,event:"Hudson Valley Regional",name:"Quality Award sponsored by Motorola Solutions Foundation"},
    {year:2016,event:"SBPLI Long Island Regional",name:"Regional Winners"},
    {year:2016,event:"SBPLI Long Island Regional",name:"Quality Award sponsored by Motorola Solutions Foundation"},
    {year:2016,event:"Iowa Regional",name:"Industrial Design Award sponsored by General Motors"},
    {year:2015,event:"SBPLI Long Island Regional",name:"Regional Chairman's Award"},
    {year:2015,event:"Virginia Regional",name:"Team Spirit Award sponsored by Chrysler"},
    {year:2014,event:"New York City Regional",name:"Regional Finalist"},
    {year:2014,event:"New York City Regional",name:"Innovation in Control Award sponsored by Rockwell Automation"},
    {year:2014,event:"SBPLI Long Island Regional",name:"Regional Winner"},
    {year:2014,event:"SBPLI Long Island Regional",name:"Entrepreneurship Award sponsored by Kleiner Perkins Caufield and Byers"},
    {year:2009,event:"New York City Regional",name:"Judges Award"},
    {year:2008,event:"Brazil Regional",name:"Regional Engineering Inspiration Award"},
    {year:2008,event:"Brazil Regional",name:"Regional Winner"},
    {year:2007,event:"Brazil Pilot",name:"Johnson & Johnson Sportsmanship Award"},
    {year:2005,event:"New Jersey Regional",name:"Engineering Inspiration Award"},
    {year:2004,event:"New Jersey Regional",name:"Judges Award Friday"},
    {year:2003,event:"J&J Mid-Atlantic Regional",name:"Rookie All Star Award Friday"}
  ],

  "frc-7563": [
    {year:2026,event:"Regional Brazil - Festival SESI de Educação",name:"Regional FIRST Impact Award"},
    {year:2026,event:"Regional Brazil - Festival SESI de Educação",name:"Regional Winners"},
    {year:2026,event:"Regional Brazil - SESI OSASCO",name:"Regional Winners"},
    {year:2026,event:"Regional Brazil - SESI OSASCO",name:"Autonomous Award sponsored by Google.org"},
    {year:2025,event:"Regional Brazil - Brasilia",name:"Regional Engineering Inspiration Award"},
    {year:2025,event:"Regional Brazil - Brasilia",name:"Regional Winners"},
    {year:2024,event:"Brazil Regional",name:"FIRST Dean's List Finalist Award (Ana Caroline S)"},
    {year:2023,event:"Brazil Regional",name:"Regional FIRST Impact Award"},
    {year:2023,event:"Brazil Regional",name:"Regional Winners"},
    {year:2019,event:"New York Tech Valley Regional",name:"Rookie Inspiration Award sponsored by National Instruments"}
  ],
  "frc-7565": [
    {year:2026,event:"Regional Brazil - Festival SESI de Educação",name:"Regional Finalists"},
    {year:2026,event:"Regional Brazil - Festival SESI de Educação",name:"Autonomous Award sponsored by Google.org"},
    {year:2026,event:"Regional Brazil - SESI OSASCO",name:"Regional Finalists"},
    {year:2025,event:"Regional Brazil - Brasilia",name:"Gracious Professionalism Award"},
    {year:2025,event:"Regional Brazil - São Paulo",name:"Regional FIRST Impact Award"},
    {year:2025,event:"Regional Brazil - São Paulo",name:"Woodie Flowers Finalist Award (Irving Daniel De Leon Vallejo)"},
    {year:2025,event:"Regional Brazil - São Paulo",name:"FIRST Dean's List Finalist Award (Diogo F)"},
    {year:2024,event:"Brazil Regional",name:"Regional Engineering Inspiration Award"},
    {year:2024,event:"Brazil Regional",name:"Regional Winners"},
    {year:2019,event:"Roebling Division",name:"Rookie All Star Award"}
  ],
  "frc-5800": [
    {year:2026,event:"Festival de Robotique Regional",name:"Regional Engineering Inspiration Award sponsored by SpaceX"},
    {year:2025,event:"Regional Brazil - Brasilia",name:"Regional Winners"},
    {year:2024,event:"Rocket City Regional",name:"Judges' Award"},
    {year:2024,event:"Brazil Regional",name:"Woodie Flowers Finalist Award (Carolina Martins Pedro)"},
    {year:2024,event:"Brazil Regional",name:"Judges' Award"},
    {year:2023,event:"Brazil Regional",name:"FIRST Dean's List Finalist Award (Helena Scussel Rosa)"},
    {year:2019,event:"Festival de Robotique a Quebec City Regional",name:"Team Spirit Award sponsored by FCA Foundation"},
    {year:2016,event:"Las Vegas Regional",name:"Rookie All Star Award"}
  ]
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try { const raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}
function writeJson<T>(key: string, value: T) { if (typeof window !== "undefined") window.localStorage.setItem(key, JSON.stringify(value)); }

export function getTeamProfile(teamId: string): TeamProfile {
  const profiles = readJson<Record<string, TeamProfile>>(PROFILE_KEY, {});
  if (!profiles[GC_PROFILE.teamId]) { profiles[GC_PROFILE.teamId] = GC_PROFILE; writeJson(PROFILE_KEY, profiles); }
  if (profiles[teamId]) {
    const current = profiles[teamId];
    if ((!current.awards || current.awards.length === 0) && SEEDED_AWARDS[teamId]) {
      current.awards = SEEDED_AWARDS[teamId];
      profiles[teamId] = current; writeJson(PROFILE_KEY, profiles);
    }
    return current;
  }
  return {
    teamId, slug: teamId, tagline: "Conheça a equipe e descubra como participar da robótica.", about: "Este perfil foi criado a partir dos dados públicos disponíveis sobre a equipe. Informações próprias podem ser enviadas para revisão do RoboHub.", story: "Perfil público gerado pelo diretório RoboHub Brasil.", areas: [], projects: [], achievements: [], awards: SEEDED_AWARDS[teamId] || [], verified: false, updatedAt: new Date().toISOString()
  };
}

export function createChangeRequest(input: Omit<ChangeRequest, "id" | "createdAt" | "status">) {
  const requests = readJson<ChangeRequest[]>(CHANGE_REQUEST_KEY, []);
  const request: ChangeRequest = { ...input, id: `change-${Date.now()}`, createdAt: new Date().toISOString(), status: "pending" };
  requests.unshift(request);
  writeJson(CHANGE_REQUEST_KEY, requests);
  return request;
}

export function getChangeRequests() { return readJson<ChangeRequest[]>(CHANGE_REQUEST_KEY, []); }


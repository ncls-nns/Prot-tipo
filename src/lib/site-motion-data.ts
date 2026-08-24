import { getTeamsByState } from "./site-database";
export const REGION_COLOR: Record<string, string> = { Norte: "#0E8A4F", Nordeste: "#F2B705", "Centro-Oeste": "#EE7623", Sudeste: "#1B3A93", Sul: "#B8503C" };
export function teamsOf(sig: string) { return getTeamsByState(sig).map((team) => ({ n: team.number || "—", name: team.name, city: team.city, state: team.state, competition: team.competition, logoUrl: team.logoUrl, sourceUrl: team.sourceUrl })); }

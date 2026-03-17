export interface Team {
  name: string;
  goals: number;
}

export interface Match {
  home: Team;
  away: Team;
}
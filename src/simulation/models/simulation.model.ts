export interface Team {
  name: string;
  goals: number;
}

export interface Match {
  home: Team;
  away: Team;
}

export enum SimulationStatus {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  FINISHED = 'FINISHED',
}

export interface SimulationState {
  name: string;
  status: SimulationStatus;
  matches: Match[];
  totalGoals: number;
  startedAt?: number;
}
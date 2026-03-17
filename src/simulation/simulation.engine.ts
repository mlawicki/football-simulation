import { SimulationState } from './models/simulation.model';

export class SimulationEngine {
  private interval?: NodeJS.Timeout;
  private seconds = 0;

  constructor(
    private state: SimulationState,
    private onUpdate: (state: SimulationState) => void,
    private onFinish: () => void,
  ) {}

  start() {
    this.seconds = 0;

    this.interval = setInterval(() => {
      this.seconds++;

      this.scoreRandomGoal();

      this.onUpdate(this.state);

      if (this.seconds === 9) {
        this.finish();
      }
    }, 1000);
  }

  finish() {
    if (this.interval) {
      clearInterval(this.interval);
    }
    this.onFinish();
  }

  private scoreRandomGoal() {
    const matches = this.state.matches;

    const match =
      matches[Math.floor(Math.random() * matches.length)];

    const team =
      Math.random() > 0.5 ? match.home : match.away;

    team.goals++;
    this.state.totalGoals++;
  }
}
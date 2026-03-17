import { Injectable } from '@nestjs/common';
import {
  SimulationState,
  SimulationStatus,
  Match,
} from './models/simulation.model';
import { SimulationEngine } from './simulation.engine';
import { SimulationGateway } from './simulation.gateway';

@Injectable()
export class SimulationService {
  private state: SimulationState;
  private engine?: SimulationEngine;
  private lastStart = 0;

  constructor(private gateway: SimulationGateway) {
    this.reset();
  }

  start(name: string) {
  const now = Date.now();

  if (now - this.lastStart < 5000) {
    throw new Error('Start cooldown 5s');
  }

  this.lastStart = now;
  this.startInternal(name);
}

private startInternal(name: string) {
  this.reset();
  this.state.name = name;
  this.state.status = SimulationStatus.RUNNING;

  this.engine = new SimulationEngine(
    this.state,
    (state) => this.gateway.broadcast(state),
    () => this.finish(),
  );

  this.engine.start();
}



  finish() {
    if (this.state.status !== SimulationStatus.RUNNING)
      return;

    this.state.status = SimulationStatus.FINISHED;
    this.gateway.broadcast(this.state);
  }

  restart() {
    this.start(this.state.name);
  }

  getState() {
    return this.state;
  }

  private reset() {
    this.state = {
      name: '',
      status: SimulationStatus.IDLE,
      totalGoals: 0,
      matches: [
        this.match('Germany', 'Poland'),
        this.match('Brazil', 'Mexico'),
        this.match('Argentina', 'Uruguay'),
      ],
    };
  }

  private match(a: string, b: string): Match {
    return {
      home: { name: a, goals: 0 },
      away: { name: b, goals: 0 },
    };
  }

  restart() {
  this.startInternal(this.state.name);
}
}
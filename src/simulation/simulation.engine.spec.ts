import { SimulationEngine } from './simulation.engine';
import { SimulationStatus } from './models/simulation.model';

function mockState() {
  return {
    name: 'Test',
    status: SimulationStatus.RUNNING,
    totalGoals: 0,
    matches: [
      {
        home: { name: 'A', goals: 0 },
        away: { name: 'B', goals: 0 },
      },
    ],
  };
}

describe('SimulationEngine', () => {
  it('should score exactly one goal', () => {
    const state = mockState();

    const engine = new SimulationEngine(
      state,
      () => {},
      () => {},
    );

    (engine as any).scoreRandomGoal();

    expect(state.totalGoals).toBe(1);
  });

  it('goal should belong to one team only', () => {
  const state = mockState();

  const engine = new SimulationEngine(
    state,
    () => {},
    () => {},
  );

  (engine as any).scoreRandomGoal();

  const match = state.matches[0];

  const goals =
    match.home.goals + match.away.goals;

  expect(goals).toBe(1);
});

jest.useFakeTimers();

it('should auto finish after 9 seconds', () => {
  const onFinish = jest.fn();

  const engine = new SimulationEngine(
    mockState(),
    () => {},
    onFinish,
  );

  engine.start();

  jest.advanceTimersByTime(9000);

  expect(onFinish).toHaveBeenCalled();
});

it('should score 9 goals in 9 seconds', () => {
  jest.useFakeTimers();

  const state = mockState();

  const engine = new SimulationEngine(
    state,
    () => {},
    () => {},
  );

  engine.start();

  jest.advanceTimersByTime(9000);

  expect(state.totalGoals).toBe(9);
});
});
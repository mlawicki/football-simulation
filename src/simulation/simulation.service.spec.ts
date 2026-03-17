import { SimulationService } from './simulation.service';
import { SimulationGateway } from './simulation.gateway';

describe('SimulationService - start', () => {
  let service: SimulationService;

  beforeEach(() => {
    const gatewayMock = {
      broadcast: jest.fn(),
    } as unknown as SimulationGateway;

    service = new SimulationService(gatewayMock);
  });

  afterEach(() => {
  jest.clearAllTimers();
  jest.useRealTimers();
});

  it('should start simulation', () => {
    service.start('UEFA 2023');

    const state = service.getState();

    expect(state.name).toBe('UEFA 2023');
    expect(state.status).toBe('RUNNING');
  });

  it('should not allow start twice within 5 seconds', () => {
  service.start('UEFA 2023');

  expect(() =>
    service.start('UEFA 2023'),
  ).toThrow();
});

it('should reset scores on restart', () => {
  service.start('UEFA 2023');

  const state = service.getState();
  state.matches[0].home.goals = 5;

  service.restart();

  const newState = service.getState();

  expect(newState.matches[0].home.goals).toBe(0);
});

it('should finish simulation', () => {
  service.start('UEFA 2023');

  service.finish();

  expect(service.getState().status).toBe('FINISHED');
});

it('should broadcast updates', () => {
  jest.useFakeTimers();

  const gatewayMock = {
    broadcast: jest.fn(),
  } as any;

  const service = new SimulationService(gatewayMock);

  service.start('UEFA 2023');

  jest.advanceTimersByTime(1000);

  expect(gatewayMock.broadcast).toHaveBeenCalled();


});
it('finish should do nothing if not running', () => {
  const gatewayMock = { broadcast: jest.fn() } as any;
  const service = new SimulationService(gatewayMock);

  service.finish();

  expect(service.getState().status).toBe('IDLE');
});

it('getState should return state', () => {
  const gatewayMock = { broadcast: jest.fn() } as any;
  const service = new SimulationService(gatewayMock);

  expect(service.getState()).toBeDefined();
});
})
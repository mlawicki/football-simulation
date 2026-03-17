import { SimulationGateway } from './simulation.gateway';

describe('SimulationGateway', () => {
  it('should broadcast state', () => {
    const gateway = new SimulationGateway();

    gateway.server = {
      emit: jest.fn(),
    } as any;

    const state = { status: 'RUNNING' } as any;

    gateway.broadcast(state);

    expect(gateway.server.emit).toHaveBeenCalledWith(
      'simulation:update',
      state,
    );
  });
});
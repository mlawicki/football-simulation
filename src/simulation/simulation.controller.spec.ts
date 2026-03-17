import { SimulationController } from './simulation.controller';
import { SimulationService } from './simulation.service';

describe('SimulationController', () => {
  let controller: SimulationController;
  let service: jest.Mocked<SimulationService>;

  beforeEach(() => {
    service = {
      start: jest.fn(),
      finish: jest.fn(),
      restart: jest.fn(),
      getState: jest.fn(),
    } as any;

    controller = new SimulationController(service);
  });

  it('should start simulation', () => {
    controller.start({ name: 'Test Simulation' });

    expect(service.start).toHaveBeenCalledWith('Test Simulation');
  });

  it('should finish simulation', () => {
    controller.finish();

    expect(service.finish).toHaveBeenCalled();
  });

  it('should restart simulation', () => {
    controller.restart();

    expect(service.restart).toHaveBeenCalled();
  });

  it('should return state', () => {
    const mockState = { status: 'RUNNING' } as any;
    service.getState.mockReturnValue(mockState);

    expect(controller.state()).toBe(mockState);
  });
});
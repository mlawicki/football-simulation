import { Test } from '@nestjs/testing';
import { SimulationModule } from './simulation.module';

describe('SimulationModule', () => {
  it('should compile module', async () => {
    const module = await Test.createTestingModule({
      imports: [SimulationModule],
    }).compile();

    expect(module).toBeDefined();
  });
});
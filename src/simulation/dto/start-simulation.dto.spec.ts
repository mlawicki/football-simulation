import { validate } from 'class-validator';
import { StartSimulationDto } from './start-simulation.dto';

it('should fail validation for short name', async () => {
  const dto = new StartSimulationDto();
  dto.name = 'short';

  const errors = await validate(dto);

  expect(errors.length).toBeGreaterThan(0);
});
import { Controller, Post, Get, Body } from '@nestjs/common';
import { SimulationService } from './simulation.service';
import { StartSimulationDto } from './dto/start-simulation.dto';

@Controller('simulation')
export class SimulationController {
  constructor(private service: SimulationService) {}

  @Post('start')
  start(@Body() dto: StartSimulationDto) {
    this.service.start(dto.name);
  }

  @Post('finish')
  finish() {
    this.service.finish();
  }

  @Post('restart')
  restart() {
    this.service.restart();
  }

  @Get()
  state() {
    return this.service.getState();
  }
}
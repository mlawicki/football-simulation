import {
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';

import { Server } from 'socket.io';
import { SimulationState } from './models/simulation.model';

@WebSocketGateway({
  cors: true,
})
export class SimulationGateway {
  @WebSocketServer()
  server: Server;

  broadcast(state: SimulationState) {
    this.server.emit('simulation:update', state);
  }
}
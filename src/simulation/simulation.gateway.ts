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
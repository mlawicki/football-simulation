describe('SimulationEngine', () => {
  it('should score goals', () => {
    const state = mockState();

    const engine = new SimulationEngine(
      state,
      () => {},
      () => {},
    );

    engine['scoreRandomGoal']();

    expect(state.totalGoals).toBe(1);
  });
});
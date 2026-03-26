function GameOver({ winner, onRestart }) {
  return (
    <section className="container">
      <h2>Game Over!</h2>
      {winner === "player" && <h3>You won!</h3>}
      {winner === "monster" && <h3>You lost!</h3>}
      {winner === "draw" && <h3>It's a draw!</h3>}
      <button onClick={onRestart}>Start New Game</button>
    </section>
  );
}
export default GameOver;
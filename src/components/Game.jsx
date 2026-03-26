import React, { useState, useEffect } from "react";
import Entity from "./Entity";
import GameOver from "./GameOver";
import Log from "./Log";

function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

function Game() {
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [currentRound, setCurrentRound] = useState(0);
  const [logMessages, setLogMessages] = useState([]);
  const [winner, setWinner] = useState(null);

  const canUseSpecialAttack = currentRound % 3 === 0 && currentRound !== 0;

  // ឆែកមើលលទ្ធផលឈ្នះចាញ់
  useEffect(() => {
    if (playerHealth <= 0 && monsterHealth <= 0) {
      setWinner("draw");
    } else if (playerHealth <= 0) {
      setWinner("monster");
    } else if (monsterHealth <= 0) {
      setWinner("player");
    }
  }, [playerHealth, monsterHealth]);

  const attackPlayer = () => {
    const damage = getRandomValue(8, 15);
    setPlayerHealth((prev) => Math.max(0, prev - damage));
    setLogMessages((prev) => [{ isPlayer: true, isDamage: true, text: ` takes ${damage} damages` }, ...prev]);
  };

  const handleAttack = () => {
    setCurrentRound(currentRound + 1);
    const damage = getRandomValue(5, 12);
    setMonsterHealth((prev) => Math.max(0, prev - damage));
    setLogMessages((prev) => [{ isPlayer: false, isDamage: true, text: ` takes ${damage} damages` }, ...prev]);
    attackPlayer();
  };

  const handleSpecialAttack = () => {
    setCurrentRound(currentRound + 1);
    const damage = getRandomValue(10, 25);
    setMonsterHealth((prev) => Math.max(0, prev - damage));
    setLogMessages((prev) => [{ isPlayer: false, isDamage: true, text: ` takes ${damage} damages (Special!)` }, ...prev]);
    attackPlayer();
  };

  const handleHeal = () => {
    setCurrentRound(currentRound + 1);
    const healValue = getRandomValue(8, 20);
    setPlayerHealth((prev) => Math.min(100, prev + healValue));
    setLogMessages((prev) => [{ isPlayer: true, isDamage: false, text: ` heal ${healValue} life points` }, ...prev]);
    attackPlayer();
  };

  const handleRestart = () => {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setCurrentRound(0);
    setLogMessages([]);
    setWinner(null);
  };

  return (
    <div id="game">
      <section id="monster" className="container">
        <Entity entityName="Monster" healthPercentage={monsterHealth} />
      </section>

      <section id="player" className="container">
        <Entity entityName="Your" healthPercentage={playerHealth} />
      </section>

      {winner && <GameOver winner={winner} onRestart={handleRestart} />}

      {!winner && (
        <section id="controls">
          <button onClick={handleAttack}>ATTACK</button>
          <button disabled={!canUseSpecialAttack} onClick={handleSpecialAttack}>SPECIAL ATTACK</button>
          <button onClick={handleHeal}>HEAL</button>
          <button onClick={() => setPlayerHealth(0)}>KILL YOURSELF</button>
        </section>
      )}

      <Log messages={logMessages} />
    </div>
  );
}
export default Game;
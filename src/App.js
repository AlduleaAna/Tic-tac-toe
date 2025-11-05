import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";
import victorySound from "./victory.mp3";
import "./App.css";

function Square({ value, onClick, highlight }) {
  return (
    <button className={`square ${highlight ? "highlight" : ""}`} onClick={onClick}>
      {value}
    </button>
  );
}

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [playerX, setPlayerX] = useState("");
  const [playerO, setPlayerO] = useState("");
  const [started, setStarted] = useState(false);
  const [scores, setScores] = useState({ X: 0, O: 0 });

  const [winningSquares, setWinningSquares] = useState([]);

  const audio = new Audio(victorySound);

  function handleClick(i) {
    if (winner || squares[i]) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { player: squares[a], line: [a, b, c] };
      }
    }
    return null;
  }

  useEffect(() => {
    const result = calculateWinner(squares);
    if (result) {
      setWinner(result.player);
      setWinningSquares(result.line);
      setScores((prev) => ({
        ...prev,
        [result.player]: prev[result.player] + 1,
      }));
      audio.play();
    }
  }, [squares]);

  function resetGame() {
    setSquares(Array(9).fill(null));
    setWinner(null);
    setWinningSquares([]);
    setXIsNext(true);
  }

  function resetAll() {
    setSquares(Array(9).fill(null));
    setWinner(null);
    setScores({ X: 0, O: 0 });
    setPlayerX("");
    setPlayerO("");
    setStarted(false);
  }

  if (!started) {
    return (
      <div className="container">
        <h2 className="intro-title">🎮 Introdu numele jucătorilor</h2>
        <div className="player-setup">
          <input
            type="text"
            placeholder="Nume jucător 1 (X)"
            value={playerX}
            onChange={(e) => setPlayerX(e.target.value)}
          />
          <input
            type="text"
            placeholder="Nume jucător 2 (O)"
            value={playerO}
            onChange={(e) => setPlayerO(e.target.value)}
          />
          <button
            className="start-btn"
            onClick={() => {
              if (playerX && playerO) setStarted(true);
              else alert("Introdu ambele nume!");
            }}
          >
            Începe jocul
          </button>
        </div>
      </div>
    );
  }

  const currentPlayer = xIsNext ? playerX || "X" : playerO || "O";

  return (
    <div className="container">
      {winner && <Confetti numberOfPieces={600} gravity={0.2} tweenDuration={7000} />}

      <div className="status">
        {winner ? (
          <>
            🏆 Câștigător: {winner === "X" ? playerX : playerO} ({winner})
          </>
        ) : (
          <>Următorul jucător: {currentPlayer}</>
        )}
      </div>

      <div className="board">
        {[0, 3, 6].map((row) => (
          <div key={row} className="board-row">
            {[0, 1, 2].map((col) => {
              const index = row + col;
              return (
                <Square
                  key={index}
                  value={squares[index]}
                  onClick={() => handleClick(index)}
                  highlight={winningSquares.includes(index)}
                />
              );
            })}
          </div>
        ))}
      </div>

      <div className="scoreboard">
        <span>
          {playerX} (X): {scores.X}
        </span>
        <span>
          {playerO} (O): {scores.O}
        </span>
      </div>

      {winner && (
        <div className="congrats">
          🎉 Felicitări, {winner === "X" ? playerX : playerO}!
        </div>
      )}

      <div className="buttons">
        <button onClick={resetGame}>Joacă din nou</button>
        <button onClick={resetAll}>Reset tot jocul</button>
      </div>
    </div>
  );
}

export default App;

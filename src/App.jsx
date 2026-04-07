// import { useState } from 'react'

import { useState } from "react";

function App() {
  const [usermove, setusermove] = useState("Paper");
  const [computermove, setcomputermove] = useState("Rock");
  const [result, setresult] = useState("");

  let emojiData = {
    Rock: "🥌",
    Paper: "📃",
    Scissors: "✂️"
  };

  function getComputerMove() {
    const moves = Object.keys(emojiData);
    const randomIndex = Math.floor(Math.random() * moves.length);
    return moves[randomIndex];
  }

  function getResult(user, comp) {
    if (user === comp) return "Draw";

    if (
      (user === "Rock" && comp === "Scissors") ||
      (user === "Paper" && comp === "Rock") ||
      (user === "Scissors" && comp === "Paper")
    ) {
      return "You Win 🎉";
    } else {
      return "Computer Wins 💻";
    }
  }

  function handleClick(move) {
    const compMove = getComputerMove();

    setusermove(move);
    setcomputermove(compMove);
    setresult(getResult(move, compMove));
  }

  return (
    <div>
      <h1>Computer : YOU</h1>

      <h2>
        {emojiData[computermove]} : {emojiData[usermove]}
      </h2>

      <h3>{result}</h3>

      {Object.keys(emojiData).map(move => (
        <button key={move} onClick={() => handleClick(move)}>
          {emojiData[move]}
        </button>
      ))}
    </div>
  );
}

export default App;
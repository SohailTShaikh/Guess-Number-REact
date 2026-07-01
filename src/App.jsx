import { useRef, useState } from "react";

export default function App() {
  const [guess, setGuess] = useState("");
  const [remainingGuess, setRemainingGuess] = useState(10);
  const [userGuess, setUserGuess] = useState([]);
  const [isDisabled, setDisabled] = useState(false);
  const [message, setMessage] = useState("");
  const [randomNumber, setRandomNumber] = useState(
    Math.floor(Math.random() * 100) + 1
  );

  const inputRef = useRef(null);

  function handleGuess() {
    const currentGuess = Number(guess);

    if (currentGuess < 1 || currentGuess > 100) {
      inputRef.current.setCustomValidity(
        "Enter a number between 1 and 100"
      );
      inputRef.current.reportValidity();
      return;
    }

    inputRef.current.setCustomValidity("");

    if (remainingGuess === 1) {
      setDisabled(true);
      setMessage(`Game Over! The number was ${randomNumber}`);
      setUserGuess((prev) => [...prev, currentGuess]);
      return;
    }

    if (currentGuess === randomNumber) {
      setDisabled(true);
      setMessage(
        `You got it in ${userGuess.length + 1} guesses!`
      );
      setUserGuess((prev) => [...prev, currentGuess]);
    } else if (currentGuess < randomNumber) {
      setMessage(`${currentGuess} is too low`);
      setRemainingGuess((prev) => prev - 1);
      setUserGuess((prev) => [...prev, currentGuess]);
    } else {
      setMessage(`${currentGuess} is too high`);
      setRemainingGuess((prev) => prev - 1);
      setUserGuess((prev) => [...prev, currentGuess]);
    }

    setGuess("");
  }

  function handleNewGame() {
    setGuess("");
    setRemainingGuess(10);
    setUserGuess([]);
    setDisabled(false);
    setMessage("");
    setRandomNumber(Math.floor(Math.random() * 100) + 1);
  }

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      <input
        ref={inputRef}
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        className="border-2 p-2 w-64"
        placeholder="Enter a number (1-100)"
      />

      <div className="flex gap-2">
        <button
          onClick={handleGuess}
          disabled={isDisabled}
          className="border px-4 py-2"
        >
          Submit Guess
        </button>

        <button
          onClick={handleNewGame}
          disabled={!isDisabled}
          className="border px-4 py-2"
        >
          New Game
        </button>
      </div>

      {message && (
        <div className="text-lg font-medium">
          {message}
        </div>
      )}

      <div>
        Remaining Guesses: {remainingGuess}
      </div>

      <div>
        Your Guesses: {userGuess.join(", ")}
      </div>
    </div>
  );
}
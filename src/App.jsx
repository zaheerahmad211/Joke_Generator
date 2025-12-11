import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [joke, setJoke] = useState("Click the button to get a joke!");
  const [loading, setLoading] = useState(false);

  const getJoke = async () => {
    setLoading(true);

    try {
      const res = await fetch("https://official-joke-api.appspot.com/random_joke");
      const data = await res.json();
      setJoke(`${data.setup} — ${data.punchline}`);
      console.log(data);
    } catch (error) {
      setJoke("Failed to load joke. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="joke-container">
      <h1>😍 Joke Generator</h1>

      <div className="joke-box">
        <p>{loading ? "Loading..." : joke}</p>
      </div>

      <button onClick={getJoke}>
        Get New Joke
      </button>
    </div>
  );
};

export default App;

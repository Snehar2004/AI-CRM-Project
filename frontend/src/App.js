import React, { useState } from "react";

function App() {
  const [doctor, setDoctor] = useState("");
  const [summary, setSummary] = useState("");
  const [history, setHistory] = useState([]);
  const [aiResult, setAiResult] = useState("");

  // 💾 SAVE DATA
  const save = async () => {
    await fetch("http://127.0.0.1:8000/log", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        doctor: doctor,
        summary: summary,
        action: "Follow-up",
      }),
    });

    alert("Saved Successfully 👍");
  };

  // 📜 HISTORY
  const getData = async () => {
    const res = await fetch("http://127.0.0.1:8000/history");
    const data = await res.json();
    setHistory(data);
  };

  // 🤖 AI FEATURE (✔ FIXED PART)
  const getAI = async () => {
    const res = await fetch("http://127.0.0.1:8000/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        input: `Doctor: ${doctor}, Summary: ${summary}`,
      }),
    });

    const data = await res.json();

    // safe handling
    setAiResult(data.suggestion || data.result || "No response");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>AI CRM System 🚀</h2>

      {/* INPUTS */}
      <input
        placeholder="Doctor Name"
        value={doctor}
        onChange={(e) => setDoctor(e.target.value)}
      />
      <br />

      <input
        placeholder="Summary"
        value={summary}
        onChange={(e) => setSummary(e.target.value)}
      />

      <br />
      <br />

      {/* BUTTONS */}
      <button onClick={save}>💾 Save</button>
      <button onClick={getData}>📜 Show History</button>
      <button onClick={getAI}>🤖 Get AI Suggestion</button>

      <br />
      <br />

      {/* AI RESULT */}
      {aiResult && (
        <h3 style={{ color: "green" }}>
          AI: {aiResult}
        </h3>
      )}

      {/* HISTORY LIST */}
      <ul>
        {history &&
          history.map((item, i) => (
            <li key={i}>
              {item.doctor} - {item.summary}
            </li>
          ))}
      </ul>
    </div>
  );
}

export default App;
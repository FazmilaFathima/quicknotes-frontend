import React, { useState } from 'react';

function App() {
  const [note, setNote] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAI = async (action) => {
    setLoading(true);
    setResult('');
    try {
      const res = await fetch(`http://localhost:5000/api/ai/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: note }),
      });
      const data = await res.json();
      setResult(JSON.stringify(data.result, null, 2));
    } catch (err) {
      setResult('Error: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <h1>QuickNotes AI</h1>
      <textarea
        rows={8}
        style={{ width: '100%', fontSize: 16 }}
        placeholder="Write or paste your note here..."
        value={note}
        onChange={e => setNote(e.target.value)}
      />
      <div style={{ margin: '16px 0' }}>
        <button onClick={() => handleAI('summarize')} disabled={loading || !note}>Summarize</button>
        <button onClick={() => handleAI('tag')} disabled={loading || !note} style={{ marginLeft: 8 }}>Tag</button>
        <button onClick={() => handleAI('todo')} disabled={loading || !note} style={{ marginLeft: 8 }}>To-Do</button>
      </div>
      {loading && <div>Loading...</div>}
      {result && (
        <pre style={{ background: '#f0f0f0', padding: 12, borderRadius: 4 }}>{result}</pre>
      )}
    </div>
  );
}

export default App;
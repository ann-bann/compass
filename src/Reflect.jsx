import { useState } from 'react';

export default function Reflect({ questions, onRestart }) {
  const [current, setCurrent] = useState(0);
  const [notes, setNotes] = useState({});

  const write = (text) => setNotes({ ...notes, [current]: text });
  const hasNote = Object.values(notes).some((n) => n.trim());

  const save = () => {
    const content = questions
      .map((q, i) => (notes[i]?.trim() ? `${q}\n\n${notes[i]}` : null))
      .filter(Boolean)
      .join('\n\n\n');
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'my-compass-note.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section>
      <div aria-hidden="true" style={{ width: 72, height: 72, borderRadius: '50%', border: '1px solid #4a4656', margin: '0 auto 48px' }} />
      <h1 id="question" style={{ fontSize: 28, lineHeight: 1.4 }}>{questions[current]}</h1>
      <textarea
        aria-labelledby="question"
        value={notes[current] || ''}
        onChange={(e) => write(e.target.value)}
        placeholder="Take your time..."
        style={{ minHeight: 220 }}
      />
      <p style={{ color: '#9a95a3', fontSize: 13 }}>
        Your note isn't sent anywhere. It disappears when you leave, unless you save it.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 32 }}>
        {questions.length > 1 && (
          <button onClick={() => setCurrent((current + 1) % questions.length)}>Another question</button>
        )}
        <button onClick={save} disabled={!hasNote}>Save my note</button>
        <button onClick={onRestart}>Start again</button>
      </div>
    </section>
  );
}
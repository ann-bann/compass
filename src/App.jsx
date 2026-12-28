import { useState } from 'react';
import './App.css';
import CompassVisual from './CompassVisual';
import Reflect from './Reflect';

export default function App() {
  const [screen, setScreen] = useState(1);
  const [answers, setAnswers] = useState({});

  return (
    <div className="app">
      <header>
        <h2>✳ COMPASS</h2>
        <p>A different perspective on yourself.</p>
      </header>

      <main>
        {screen === 1 && (
          <section>
            <p>WELCOME TO COMPASS</p>
            <h1>Are you becoming who you intend to be?</h1>
            <p>
              Discover the relationship between what you want, what occupies
              your attention, and what you actually do.
            </p>
            <button onClick={() => setScreen(2)}>Discover my Compass →</button>
          </section>
        )}

        {screen === 2 && (
  <section>
    <p>STEP 2 OF 4 · CONTRIBUTE</p>
    <h1>Tell us what your days look like.</h1>
    <p>Six questions are required. Two are optional.</p>

    {[
      ["AS01", "What are three things you want more of in your life over the next few years?", true],
      ["AS02", "If you could make meaningful progress on only one thing this year, what would it be?", false],
      ["AT01", "What does a typical weekday look like outside work?", true],
      ["AT02", "What content do you find yourself returning to?", true],
      ["AT03", "What occupies your mind when you're doing nothing?", false],
      ["AC01", "What have you spent time actually doing toward your aspirations in the last two weeks?", true],
      ["AC02", "What do you end up spending more time on than you intend to?", true],
      ["CN01", "What currently takes up a lot of your time, whether you want it to or not?", true],
    ].map(([id, question, required]) => (
      <div key={id} style={{ marginTop: 28 }}>
        <label htmlFor={id}>
          <strong>{question}</strong>
          {!required && <span> (Optional)</span>}
        </label>
        <textarea
          id={id}
          value={answers[id] || ''}
          onChange={(e) =>
            setAnswers({ ...answers, [id]: e.target.value })
          }
          placeholder="Your answer..."
          style={{ minHeight: 80 }}
        />
      </div>
    ))}

    <div style={{ marginTop: 30 }}>
  <p style={{ fontSize: 14, color: '#777' }}>
    {["AS01", "AT01", "AT02", "AC01", "AC02", "CN01"]
      .filter((id) => answers[id]?.trim()).length}
    /6 required questions completed
  </p>

  <button
    disabled={
      !["AS01", "AT01", "AT02", "AC01", "AC02", "CN01"]
        .every((id) => answers[id]?.trim())
    }
    onClick={() => setScreen(3)}
  >
    See my Compass →
  </button>
</div>
  </section>
)}

        {screen === 3 && (
  <section>
    <p>STEP 3 OF 4</p>
    <h1>Your Compass</h1>
    <p style={{ fontSize: 14, color: '#777' }}>
      This is a sample profile, not based on your answers.
    </p>
    <CompassVisual />
    <button onClick={() => setScreen(4)}>Reflect →</button>
  </section>
)}

        {screen === 4 && (
  <Reflect
    onRestart={() => {
      setAnswers({});
      setScreen(1);
    }}
  />
)}
      </main>
    </div>
  );
}

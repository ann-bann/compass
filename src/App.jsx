import { useState } from 'react';
import './App.css';
import CompassVisual from './CompassVisual';
import Reflect from './Reflect';
import { toCompass } from './toCompass';

const QUESTIONS = [
  ['AS01', 'What are three things you want more of in your life over the next few years?', true],
  ['AS02', 'If you could make meaningful progress on only one thing this year, what would it be?', false],
  ['AT01', 'What does a typical weekday look like outside work?', true],
  ['AT02', 'What content do you find yourself returning to?', true],
  ['AT03', "What occupies your mind when you're doing nothing?", false],
  ['AC01', 'What have you spent time actually doing toward your aspirations in the last two weeks?', true],
  ['AC02', 'What do you end up spending more time on than you intend to?', true],
  ['CN01', 'What currently takes up a lot of your time, whether you want it to or not?', true],
];

export default function App() {
  const [screen, setScreen] = useState(1);
  const [answers, setAnswers] = useState({});
  const [compass, setCompass] = useState(null);
  const [error, setError] = useState(false);

  const required = QUESTIONS.filter(([, , needed]) => needed);
  const completed = required.filter(([id]) => answers[id]?.trim()).length;

  const readAnswers = async () => {
    setScreen(3);
    setCompass(null);
    setError(false);
    try {
      const response = await fetch('/api/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      if (!response.ok) throw new Error('Request failed');
      setCompass(toCompass(await response.json(), answers));
    } catch (e) {
      console.error(e);
      setError(true);
    }
  };

  const restart = () => {
    setAnswers({});
    setCompass(null);
    setScreen(1);
  };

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
            <p>Discover the relationship between what you want, what occupies your attention, and what you actually do.</p>
            <button onClick={() => setScreen(2)}>Discover my Compass →</button>
          </section>
        )}

        {screen === 2 && (
          <section>
            <p>STEP 2 OF 4</p>
            <h1>Tell us what your days look like.</h1>
            <p>Six questions are required. Two are optional.</p>
            <p style={{ fontSize: 13, color: '#9a95a3' }}>
              Your answers are sent to Google's Gemini AI to create your compass. Google may
              use them to improve its products, and people may review them. Please leave out
              names and sensitive details.
            </p>
            {QUESTIONS.map(([id, question, needed]) => (
              <div key={id} style={{ marginTop: 28 }}>
                <label htmlFor={id}>
                  <strong>{question}</strong>
                  {!needed && <span> (Optional)</span>}
                </label>
                <textarea
                  id={id}
                  maxLength={1500}
                  value={answers[id] || ''}
                  onChange={(e) => setAnswers({ ...answers, [id]: e.target.value })}
                  placeholder="Your answer..."
                />
              </div>
            ))}
            <div style={{ marginTop: 30 }}>
              <p>{completed}/{required.length} required questions completed</p>
              <button disabled={completed < required.length} onClick={readAnswers}>See my Compass →</button>
            </div>
          </section>
        )}

        {screen === 3 && (
          <section>
            <p>STEP 3 OF 4</p>
            <h1>Your Compass</h1>
            {!compass && !error && <p role="status">Sitting with your answers...</p>}
            {error && (
              <div>
                <p>Your compass couldn't be drawn just now.</p>
                <button onClick={readAnswers}>Try again</button>{' '}
                <button onClick={() => setScreen(2)}>Edit my answers</button>
              </div>
            )}
            {compass && compass.themes.length === 0 && (
              <div>
                <p>There isn't enough yet to draw your compass. A little more about what you've actually done would help.</p>
                <button onClick={() => setScreen(2)}>Edit my answers</button>
              </div>
            )}
            {compass && compass.themes.length > 0 && (
              <>
                <CompassVisual themes={compass.themes} />
                <button onClick={() => setScreen(4)}>Reflect →</button>
              </>
            )}
          </section>
        )}

        {screen === 4 && compass && (
          <Reflect questions={compass.questions} onRestart={restart} />
        )}
      </main>
    </div>
  );
}
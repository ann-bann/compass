import { useEffect, useRef, useState } from 'react';
import p5 from 'p5';

// Sample data. want and do are needed for a gap; leave out mind or do if unknown.
const themes = [
  {
    name: 'Financial security',
    scores: { want: 3, mind: 3, do: 1 },
    line: "Your mind is on money. Your actions are only just beginning.",
    said: {
      'You want': 'Be more financially literate',
      'On your mind': 'Financial advice, mutual funds and stocks',
      'You did': 'Opened a new bank account to set aside money for travel',
      'Also taking your time': 'Work till late, lots of takeout orders',
    },
  },
  {
    name: 'Lifestyle',
    scores: { want: 2, mind: 2, do: 2 },
    line: 'Here, what you want and what you do seem to move together.',
    said: {
      'You want': 'A better lifestyle',
      'On your mind': 'Dance and food videos',
      'You do': 'Workouts, spending time with family',
    },
  },
  {
    name: 'Travel',
    scores: { want: 3, mind: null, do: 2 },
    line: "You've taken a real step towards travel.",
    said: {
      'You want': 'To travel more',
      'You did': 'Opened a new bank account to set aside money for travel',
    },
  },
];

export default function CompassVisual() {
  const holder = useRef(null);
  const sketchRef = useRef(null);
  const current = useRef(0);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const theme = themes[index];

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const sketch = (p) => {
      let angle = 0;
      let shown = 0;
      let since = 0;
      const size = () => Math.min(holder.current.clientWidth, 420);

      const needle = (deg, length, weight, colour, dash = []) => {
        const a = p.radians(deg - 90);
        p.stroke(colour);
        p.strokeWeight(weight);
        p.drawingContext.shadowColor = colour;
        p.drawingContext.shadowBlur = 14;
        p.drawingContext.setLineDash(dash);
        p.line(180, 180, 180 + p.cos(a) * length, 180 + p.sin(a) * length);
        p.drawingContext.setLineDash([]);
        p.drawingContext.shadowBlur = 0;
      };

      p.setup = () => {
        p.createCanvas(size(), size());
        p.colorMode(p.HSL, 360, 100, 100, 1);
        if (still) p.noLoop();
      };

      p.draw = () => {
        const { scores } = themes[current.current];
        // Restart the drift when the theme changes
        if (shown !== current.current) {
          shown = current.current;
          since = p.millis();
          angle = 0;
        }
        const target = scores.do == null ? 0 : Math.max(0, scores.want - scores.do) * 45;
        if (still) angle = target;
        else if (p.millis() - since > 900) angle += (target - angle) * 0.03;

        const t = still ? 0 : p.millis() / 1000;
        const gap = p.radians(angle);

        p.clear();
        p.scale(p.width / 360);
        p.noStroke();
        p.fill(260, 55, 11);
        p.circle(180, 180, 358);

        // Ripples, warped inside the gap
        p.noFill();
        p.strokeWeight(2.5);
        for (let r = 1; r <= 16; r++) {
          p.stroke((r * 24 + t * 25) % 360, 90, 62, 0.45);
          p.beginShape();
          for (let s = 0; s <= 180; s++) {
            const q = (s / 180) * p.TWO_PI;
            const warp = gap > 0.05 && q < gap ? p.sin((p.PI * q) / gap) : 0;
            const R = r * 10 + p.sin(q * 6 + t + r * 0.6) * 1.5 + warp * p.sin(q * 14 - t * 2 + r) * 7;
            p.vertex(180 + p.cos(q - p.HALF_PI) * R, 180 + p.sin(q - p.HALF_PI) * R);
          }
          p.endShape();
        }

        if (gap > 0.05) {
          p.noStroke();
          p.fill((320 + t * 25) % 360, 100, 60, 0.22);
          p.arc(180, 180, 320, 320, -p.HALF_PI, gap - p.HALF_PI, p.PIE);
        }

        needle(0, 145, 8, '#ffd36b');
        if (scores.do != null) needle(angle, 118, 5, '#ffffff');
        if (scores.mind != null) {
          const offset = Math.max(0, scores.want - scores.mind) * -45 || -6;
          needle(offset, 132, 3, '#6ff5e0', [5, 8]);
        }

        p.noStroke();
        p.fill(0, 0, 100);
        p.circle(180, 180, 18);
      };

      p.windowResized = () => p.resizeCanvas(size(), size());
      p.mousePressed = (event) => {
        if (event.target === p.canvas) setOpen(true);
      };
    };

    sketchRef.current = new p5(sketch, holder.current);
    return () => sketchRef.current.remove();
  }, []);

  const choose = (i) => {
    current.current = i;
    setIndex(i);
    setOpen(false);
    sketchRef.current.redraw();
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div
        ref={holder}
        style={{ width: '100%', maxWidth: 420, margin: '20px auto', cursor: 'pointer' }}
      />

      <div style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16, padding: '6px 16px', borderRadius: 20, background: 'transparent', fontSize: 13 }}>
        <span style={{ color: '#ffd36b' }}>● What you want</span>
        {theme.scores.mind != null && <span style={{ color: '#6ff5e0' }}>● On your mind</span>}
        {theme.scores.do != null && <span style={{ color: '#ffffff' }}>● What you do</span>}
      </div>

      <h2 style={{ fontFamily: 'Georgia, serif' }}>{theme.line}</h2>

      <button onClick={() => setOpen(!open)}>
        {open ? 'Close' : "What's behind this?"}
      </button>

      {open && (
        <div style={{ textAlign: 'left', margin: '16px 0' }}>
          {Object.entries(theme.said).map(([label, words]) => (
            <p key={label}><strong>{label}:</strong> {words}</p>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8, margin: '24px 0' }}>
        {themes.map((item, i) => (
          <button key={item.name} onClick={() => choose(i)} style={{ opacity: i === index ? 1 : 0.55 }}>
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
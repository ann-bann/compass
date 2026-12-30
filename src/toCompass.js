const valid = (score) => [1, 2, 3].includes(score);

export function toCompass(data, answers) {
  const words = (ids = []) => ids.map((id) => answers[id]?.trim()).filter(Boolean).join('; ');

  const themes = data.themes
    .filter((t) => valid(t.scores.aspiration) && valid(t.scores.action))
    .map((t) => {
      const want = t.scores.aspiration;
      const done = t.scores.action;
      const observed = data.observations
        .filter((o) => o.theme_id === t.id)
        .map((o) => o.text)
        .join(' ');
      const said = {
        'You want': words(t.evidence.aspiration),
        'On your mind': words(t.evidence.attention),
        'What you did': words(t.evidence.action),
        'Also taking your time': words(t.context?.source_ids),
      };
      return {
        name: t.label,
        scores: { want, mind: valid(t.scores.attention) ? t.scores.attention : null, do: done },
        line: observed || (want > done
          ? "There's some distance here between what you want and what you do."
          : 'Here, what you want and what you do seem to move together.'),
        said: Object.fromEntries(Object.entries(said).filter(([, value]) => value)),
      };
    });

  return { themes, questions: data.reflection_questions };
}
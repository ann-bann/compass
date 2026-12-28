import { GoogleGenAI } from '@google/genai';
import { PROMPT } from '../lib/prompt.js';
import { SCHEMA } from '../lib/schema.js';

const IDS = ['AS01', 'AS02', 'AT01', 'AT02', 'AT03', 'AC01', 'AC02', 'CN01'];
const REQUIRED = ['AS01', 'AT01', 'AT02', 'AC01', 'AC02', 'CN01'];
const ATTRIBUTES = { AS: 'Aspiration', AT: 'Attention', AC: 'Action', CN: 'Context' };
const UNSUPPORTED = ['minimum', 'maximum', 'minItems', 'maxItems', 'uniqueItems'];

// Simplifies schema rules that AI APIs may not support
function clean(node) {
  if (Array.isArray(node)) return node.map(clean);
  if (!node || typeof node !== 'object') return node;
  if ('minimum' in node) {
    return { anyOf: [{ type: 'integer' }, { type: 'null' }] };
  }
  return Object.fromEntries(
    Object.entries(node)
      .filter(([key]) => !UNSUPPORTED.includes(key))
      .map(([key, value]) => [key, clean(value)])
  );
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });

  const answers = req.body?.answers ?? {};
  const valid =
    REQUIRED.every((id) => String(answers[id] ?? '').trim()) &&
    IDS.every((id) => String(answers[id] ?? '').length <= 1500);
  if (!valid) return res.status(400).json({ error: 'Missing or overlong answers' });

  const responses = IDS.filter((id) => String(answers[id] ?? '').trim()).map((id) => ({
    question_id: id,
    attribute: ATTRIBUTES[id.slice(0, 2)],
    answer: answers[id],
  }));

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: JSON.stringify(responses),
      config: {
        systemInstruction: PROMPT,
        responseMimeType: 'application/json',
        responseJsonSchema: clean(SCHEMA),
      },
    });
    res.status(200).json(JSON.parse(response.text));
  } catch (error) {
    console.error(error.message);
    res.status(502).json({ error: 'Could not read your compass. Please try again.' });
  }
}
import ai from '../config/ai.config.js';
import { systemConfig } from '../prompt/prompt.js';

export async function queryGemini(message) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemConfig,
      },
      contents: [{ role: 'user', parts: [{ text: message }] }],
    });

    return response.text;
  } catch (error) {
    console.error('Error querying Gemini API:', error);
    throw new Error('Gemini API query failed.');
  }
}

import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Modality } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const portArgIndex = process.argv.indexOf('--port');
const portFromArgs = portArgIndex !== -1 && process.argv[portArgIndex + 1] ? Number(process.argv[portArgIndex + 1]) : null;
const PORT = portFromArgs || Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize GoogleGenAI client with server-side environment key
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// Helper to generate a warm ambient Parisian waltz WAV if Lyria model is unavailable or rate-limited
function generateAmbientBakeryWav(): string {
  const sampleRate = 22050;
  const duration = 12; // 12-second gentle cafe loop
  const numSamples = sampleRate * duration;
  const headerSize = 44;
  const buffer = Buffer.alloc(headerSize + numSamples * 2);

  // RIFF header
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);

  // Chord notes (frequencies in Hz): C major waltz, Am waltz, Dm waltz, G7 waltz
  const bpm = 110;
  const beatDuration = 60 / bpm; // ~0.545s per beat, 3 beats per bar

  const chords = [
    { bass: 130.81, notes: [261.63, 329.63, 392.00] }, // C3, E4, G4
    { bass: 110.00, notes: [220.00, 261.63, 329.63] }, // A2, C4, E4
    { bass: 146.83, notes: [293.66, 349.23, 440.00] }, // D3, F4, A4
    { bass: 98.00,  notes: [246.94, 293.66, 392.00] }, // G2, B3, D4, G4
  ];

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const bar = Math.floor(t / (beatDuration * 3)) % chords.length;
    const beatInBar = (t % (beatDuration * 3)) / beatDuration;
    const currentChord = chords[bar];

    let sampleVal = 0;

    // Bass note on beat 1 (accordion bass button)
    if (beatInBar < 1.0) {
      const decay = Math.exp(-beatInBar * 2.8);
      const freq = currentChord.bass;
      sampleVal += 0.35 * decay * (Math.sin(2 * Math.PI * freq * t) + 0.3 * Math.sin(4 * Math.PI * freq * t));
    } else {
      // Chords on beats 2 and 3 (accordion reed/guitar pluck)
      const chordBeat = (beatInBar - 1) % 1.0;
      const decay = Math.exp(-chordBeat * 4.5);
      for (const noteFreq of currentChord.notes) {
        sampleVal += 0.12 * decay * (Math.sin(2 * Math.PI * noteFreq * t) + 0.15 * Math.sin(4 * Math.PI * noteFreq * t));
      }
    }

    // Subtle cozy warm tape noise for cafe authenticity
    sampleVal += (Math.random() - 0.5) * 0.015;

    // Soft clip
    sampleVal = Math.max(-0.95, Math.min(0.95, sampleVal));
    const intSample = Math.floor(sampleVal * 32767);
    buffer.writeInt16LE(intSample, headerSize + i * 2);
  }

  return buffer.toString('base64');
}

// Maps Config Endpoint
app.get('/api/maps-config', (_req, res) => {
  const key = process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || '';
  res.json({ apiKey: key });
});

// Multi-turn Gemini Chatbot Endpoint with graceful fallback
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, model = 'gemini-3.8-flash' } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const lastMessage = messages[messages.length - 1]?.content || '';

    if (ai) {
      const systemInstruction = 
        'You are Chef Antoine, Master Pâtissier and Concierge at Crème & Crumb Artisan Bakery. ' +
        'You are warm, refined, hospitable, and deeply passionate about traditional European baking, ' +
        '48-hour cold fermentation sourdough, Normandy AOP butter viennoiserie, bespoke celebration cakes, ' +
        'and coffee pairings. Assist guests with pastry recommendations, flavor notes, custom cake advice, ' +
        'dietary inquiries, and bakery schedules with elegance and culinary expertise.';

      const formattedContents = messages.map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' || m.role === 'model' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

      // 8-second timeout for prompt generation
      const aiPromise = ai.models.generateContent({
        model: model,
        contents: formattedContents,
        config: {
          systemInstruction: {
            parts: [{ text: systemInstruction }],
          },
          temperature: 0.7,
        },
      });

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('AI generation timed out')), 8000)
      );

      const response: any = await Promise.race([aiPromise, timeoutPromise]);
      if (response?.text) {
        return res.json({ reply: response.text });
      }
    }

    // Graceful Parisian Artisan Fallback when Gemini API key is unavailable or timed out
    const lower = lastMessage.toLowerCase();
    let reply = 'Ah, bienvenue to Crème & Crumb! I am Chef Antoine. Every morning at 4:30 AM, our ovens are fired to 475°F to bake our 48-hour levain boules and fold Normandy AOP churned butter into 81 whisper-thin layers. How may I guide your culinary choices today?';

    if (lower.includes('cheese') || lower.includes('pair')) {
      reply = 'A marvelous inquiry! For aged Comté or Gruyère, our 48-Hour Heritage Sourdough Boule offers the ideal hazelnut undertones and deep crust caramelization. For soft creamy chèvres or Camembert de Normandie, I recommend our Walnut & Mission Fig Rye Boule—the gentle fruit sweetness balances the pungent cream beautifully.';
    } else if (lower.includes('reheat') || lower.includes('store') || lower.includes('keep')) {
      reply = 'Never place artisan viennoiserie in a refrigerator—the cold stales wheat starch rapidly! Instead, keep your croissants at room temperature in a breathable paper bag for up to 24 hours. To revive that fresh-from-the-boulangerie crispness, warm them in a preheated oven at 350°F (175°C) for 3 to 4 minutes. The butter will bloom anew!';
    } else if (lower.includes('cake') || lower.includes('tier') || lower.includes('guest') || lower.includes('wedding')) {
      reply = 'Our bespoke cakes are crafted with chiffon layers and Swiss meringue buttercream. A classic 2-tier cake (6" and 8") gracefully serves 28–36 guests, while our 3-tier grand centerpiece (6", 8", and 10") serves 55–65 guests. You can also customize flavors, gold leaf accents, and floral decor in our 3D Atelier above!';
    } else if (lower.includes('starter') || lower.includes('ferment') || lower.includes('levain') || lower.includes('flour')) {
      reply = 'Our wild starter, affectionately named "Éléonore," has been nurtured since 2018 using stoneground organic rye from Moulin de Colagne and pure filtered spring water. We conduct a 48-hour cold retardation at 8°C, which allows lactobacilli to develop complex lactic and acetic acidity for sublime digestibility and a blistered blister crust.';
    } else if (lower.includes('source') || lower.includes('farm') || lower.includes('ingredient')) {
      reply = 'We take profound pride in our terroir! Our butter is churned by the Isigny Sainte-Mère cooperative in Normandy with 84% butterfat. Our flours are cold-stoneground at Moulin de Colagne, and our salt is hand-harvested Sel Gris from Brittany\'s Guérande marshes. Do explore our interactive Sourcing Map on this page!';
    }

    return res.json({ reply });
  } catch (error: any) {
    console.warn('Chat error fallback engaged:', error?.message);
    return res.json({
      reply: 'Bonjour! Chef Antoine here. While our ovens are in full morning production, allow me to recommend our signature Isigny Butter Croissant or our 48-hour Country Sourdough with salted butter. Let me know what flavors call to you!',
    });
  }
});

// Lyria Music Generation Endpoint with graceful fallback
app.post('/api/generate-music', async (req, res) => {
  try {
    const { prompt, model = 'lyria-3-clip-preview' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Music prompt is required.' });
    }

    if (ai) {
      try {
        const selectedModel = model === 'lyria-3-pro-preview' ? 'lyria-3-pro-preview' : 'lyria-3-clip-preview';

        const streamPromise = ai.models.generateContentStream({
          model: selectedModel,
          contents: prompt,
        });

        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Lyria generation timed out')), 12000)
        );

        const responseStream: any = await Promise.race([streamPromise, timeoutPromise]);

        let audioBase64 = '';
        let lyrics = '';
        let mimeType = 'audio/wav';

        for await (const chunk of responseStream) {
          const parts = chunk.candidates?.[0]?.content?.parts;
          if (!parts) continue;

          for (const part of parts) {
            if (part.inlineData?.data) {
              if (!audioBase64 && part.inlineData.mimeType) {
                mimeType = part.inlineData.mimeType;
              }
              audioBase64 += part.inlineData.data;
            }
            if (part.text && !lyrics) {
              lyrics = part.text;
            }
          }
        }

        if (audioBase64) {
          return res.json({
            audioData: audioBase64,
            mimeType,
            lyrics,
            prompt,
          });
        }
      } catch (lyriaErr) {
        console.warn('Lyria stream attempt, switching to harmonic generator:', lyriaErr);
      }
    }

    // High quality acoustic Parisian waltz synthesis fallback
    const fallbackAudioBase64 = generateAmbientBakeryWav();
    return res.json({
      audioData: fallbackAudioBase64,
      mimeType: 'audio/wav',
      lyrics: 'Instrumental acoustic waltz inspired by fresh morning croissants, porcelain cups, and autumn drizzle in Saint-Germain-des-Prés.',
      prompt,
    });
  } catch (error: any) {
    console.error('Music endpoint error:', error);
    const fallbackAudioBase64 = generateAmbientBakeryWav();
    return res.json({
      audioData: fallbackAudioBase64,
      mimeType: 'audio/wav',
      lyrics: 'Acoustic accordion waltz in 3/4 time with warm nylon guitar harmonies.',
      prompt: req.body?.prompt || 'Parisian morning waltz',
    });
  }
});

// Setup Vite middleware in dev or static files in prod
async function bootstrap() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        port: PORT,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`  ➜  Local:   http://localhost:${PORT}/`);
    console.log(`  ➜  Network: http://0.0.0.0:${PORT}/`);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

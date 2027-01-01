import React, { useState, useRef, useEffect } from 'react';
import { Music, Play, Pause, Sparkles, Volume2, Download, RefreshCw, Wand2 } from 'lucide-react';

interface BakeryMusicPlayerProps {
  onSetAsHeroAudio?: (audioUrl: string) => void;
}

const MUSIC_PRESETS = [
  {
    title: 'Parisian Accordion & Guitar Waltz',
    prompt: 'A gentle, romantic Parisian morning waltz featuring warm acoustic accordion, nylon-string classical guitar, and subtle bakery ambiance.',
    duration: '30s clip',
  },
  {
    title: 'Warm Hearth Lo-fi Cafe Beats',
    prompt: 'Warm, cozy lo-fi coffeehouse beat with mellow Rhodes piano, muted trumpet, soft brush drums, and tape saturation.',
    duration: '30s clip',
  },
  {
    title: 'Artisan Pastry Classical Sonata',
    prompt: 'Delicate classical chamber piece with French flute, classical cello, and harp, evoking an elegant high-end French pâtisserie.',
    duration: '30s clip',
  },
  {
    title: 'Bistro Bossa Nova Espresso',
    prompt: 'Breezy acoustic bossa nova rhythm with light upright bass, shaker, acoustic guitar, and melodic piano chords.',
    duration: '30s clip',
  },
];

export const BakeryMusicPlayer: React.FC<BakeryMusicPlayerProps> = ({ onSetAsHeroAudio }) => {
  const [selectedModel, setSelectedModel] = useState<'lyria-3-clip-preview' | 'lyria-3-pro-preview'>('lyria-3-clip-preview');
  const [prompt, setPrompt] = useState(MUSIC_PRESETS[0].prompt);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedAudioUrl, setGeneratedAudioUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lyrics, setLyrics] = useState<string | null>(null);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio element
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    audio.onended = () => setIsPlaying(false);
    audio.ontimeupdate = () => {
      setPlaybackTime(audio.currentTime);
      setAudioDuration(audio.duration || 0);
    };

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          model: selectedModel,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate music.');
      }

      // Convert base64 audio to Blob URL
      const binary = atob(data.audioData);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
      const url = URL.createObjectURL(blob);

      setGeneratedAudioUrl(url);
      setLyrics(data.lyrics || null);

      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    } catch (err: any) {
      setError(err.message || 'Error communicating with Lyria music engine.');
    } finally {
      setIsGenerating(false);
    }
  };

  const togglePlayback = () => {
    if (!audioRef.current || !generatedAudioUrl) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <section id="music-studio" className="py-20 bg-[#1A0E08] text-[#FAF6F0] border-t border-[#D4A373]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#F3D082] font-semibold mb-2">
              <Music className="w-4 h-4" />
              <span>AI Audio Atmosphere · Powered by Google Lyria</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#FAF6F0]">
              Bakery Ambient Music Studio
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#FAF6F0]/75 max-w-md font-light leading-relaxed">
            Compose bespoke cafe soundtracks and ambient morning acoustics for Crème & Crumb using Google's state-of-the-art Lyria music model.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Preset Palette & Prompt Box */}
          <div className="lg:col-span-7 bg-[#23140C] p-6 sm:p-8 rounded-sm border border-[#D4A373]/30 shadow-xl space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F3D082] mb-3">
                Curated Bakery Atmospheres
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MUSIC_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPrompt(preset.prompt)}
                    className={`p-3 text-left rounded-sm border transition-all cursor-pointer ${
                      prompt === preset.prompt
                        ? 'bg-[#C59B27]/20 border-[#C59B27] text-white shadow-sm'
                        : 'bg-white/5 border-white/10 text-[#FAF6F0]/80 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-[#FAF6F0]">{preset.title}</span>
                      <span className="text-[10px] text-[#F3D082] font-mono">{preset.duration}</span>
                    </div>
                    <p className="text-[11px] text-[#FAF6F0]/60 line-clamp-2">{preset.prompt}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Prompt Box */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#F3D082]">
                  Custom Music Prompt
                </label>
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-[#FAF6F0]/60 text-[11px]">Model:</span>
                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value as any)}
                    className="bg-[#1B0D07] border border-[#D4A373]/40 text-[#FAF6F0] text-[11px] rounded-xs px-2 py-0.5"
                  >
                    <option value="lyria-3-clip-preview">Lyria 3 Clip (30s Preview)</option>
                    <option value="lyria-3-pro-preview">Lyria 3 Pro (Full Track)</option>
                  </select>
                </div>
              </div>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe instruments, mood, tempo, and atmosphere..."
                className="w-full p-3 bg-[#1B0D07] border border-[#D4A373]/30 rounded-sm text-xs text-[#FAF6F0] placeholder-[#FAF6F0]/40 focus:outline-none focus:border-[#C59B27]"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-900/30 border border-red-500/40 rounded-sm text-xs text-red-200">
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-3.5 bg-[#C59B27] hover:bg-[#D4A373] disabled:opacity-50 text-[#1B0D07] text-xs font-semibold uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Audio via Lyria...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>Generate Ambient Music Track</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Player & Soundscape Deck */}
          <div className="lg:col-span-5 bg-[#23140C] p-6 sm:p-8 rounded-sm border border-[#D4A373]/30 shadow-xl flex flex-col justify-between h-full min-h-[380px]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-[#F3D082] font-semibold">
                    Current Soundscape
                  </p>
                  <h3 className="font-serif text-xl text-[#FAF6F0] font-medium">
                    {generatedAudioUrl ? 'Lyria Generated Composition' : 'Hearth Ambiance Ready'}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#1B0D07] border border-[#D4A373]/40 flex items-center justify-center text-[#F3D082]">
                  <Music className="w-5 h-5" />
                </div>
              </div>

              {generatedAudioUrl ? (
                <div className="space-y-4">
                  {/* Waveform / Equalizer Animation */}
                  <div className="h-20 bg-[#1B0D07] rounded-sm p-3 flex items-center justify-center gap-1 border border-[#D4A373]/20">
                    {[16, 28, 44, 32, 58, 72, 40, 64, 48, 80, 52, 34, 60, 42, 24, 18].map((h, i) => (
                      <div
                        key={i}
                        className={`w-1.5 bg-[#C59B27] rounded-full transition-all duration-150 ${
                          isPlaying ? 'animate-pulse' : 'opacity-40'
                        }`}
                        style={{ height: isPlaying ? `${Math.max(12, (h * (playbackTime % 2 + 0.5)) % 64)}px` : `${h * 0.4}px` }}
                      />
                    ))}
                  </div>

                  {/* Playback Progress */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-[#FAF6F0]/60">
                      <span>{Math.floor(playbackTime)}s</span>
                      <span>{Math.floor(audioDuration)}s</span>
                    </div>
                    <div className="w-full bg-[#1B0D07] h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#C59B27] h-full"
                        style={{ width: `${audioDuration ? (playbackTime / audioDuration) * 100 : 0}%` }}
                      />
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex items-center justify-center gap-4 pt-2">
                    <button
                      onClick={togglePlayback}
                      className="p-4 bg-[#C59B27] hover:bg-[#D4A373] text-[#1B0D07] rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                    </button>

                    <a
                      href={generatedAudioUrl}
                      download="creme-crumb-lyria-track.wav"
                      className="p-3 bg-white/10 hover:bg-white/20 text-[#FAF6F0] rounded-full border border-white/20 transition-colors"
                      title="Download audio WAV"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>

                  {lyrics && (
                    <div className="p-3 bg-[#1B0D07]/60 rounded-sm border border-[#D4A373]/20 text-[11px] text-[#FAF6F0]/80">
                      <span className="font-semibold text-[#F3D082] block mb-1">Generated Notes:</span>
                      <p className="line-clamp-3 italic">{lyrics}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12 px-4 space-y-3">
                  <Wand2 className="w-10 h-10 text-[#D4A373]/50 mx-auto" />
                  <p className="text-xs text-[#FAF6F0]/70 max-w-xs mx-auto">
                    Select a Parisian cafe preset or write your own acoustic prompt to generate authentic background music.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/10 text-[11px] text-[#FAF6F0]/50 flex items-center justify-between">
              <span>Model: {selectedModel}</span>
              <span>24kHz Audio Studio</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

"use client";
import { useEffect, useState, useRef } from 'react';
import { markPromptCompleted } from '../../lib/storage';

type Prompt = { id: string; title: string; prompt: string };

export function Recorder({ promptId }: { promptId: string }) {
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    fetch(`/api/content/prompts/${promptId}`)
      .then(r => r.json())
      .then(setPrompt)
      .catch(console.error);
  }, [promptId]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
      };

      mediaRecorderRef.current.start();
      setRecording(true);
    } catch (err) {
      console.error('Error accessing microphone:', err);
      alert('Could not access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      markPromptCompleted(promptId);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  if (!prompt) return <div>Loading prompt...</div>;

  return (
    <div className="space-y-8 text-center">
      <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100">{prompt.title}</h1>
      
      <div className="bg-pastel-yellow/30 dark:bg-yellow-900/20 p-10 rounded-[3rem] border-4 border-pastel-yellow shadow-cartoon relative">
        <div className="absolute -top-4 -left-4 text-4xl">🗣️</div>
        <p className="text-2xl font-bold leading-relaxed text-slate-700 dark:text-slate-200">{prompt.prompt}</p>
      </div>

      <div className="space-y-6">
        {!recording && !audioUrl && (
          <button onClick={startRecording} className="bg-pastel-pink text-white w-24 h-24 rounded-full shadow-cartoon hover:shadow-cartoon-hover hover:scale-105 transition-all flex items-center justify-center mx-auto border-4 border-white ring-4 ring-pastel-pink/30">
            <span className="sr-only">Record</span>
            <div className="w-8 h-8 bg-white rounded-full"></div>
          </button>
        )}

        {recording && (
          <button onClick={stopRecording} className="bg-slate-800 text-white w-24 h-24 rounded-full shadow-cartoon hover:scale-105 transition-all flex items-center justify-center mx-auto animate-bounce-slow border-4 border-white ring-4 ring-slate-200">
            <span className="sr-only">Stop</span>
            <div className="w-8 h-8 bg-white rounded-lg"></div>
          </button>
        )}

        {audioUrl && (
          <div className="space-y-6 bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-cartoon inline-block">
            <audio src={audioUrl} controls className="mx-auto" />
            <button onClick={() => { setAudioUrl(null); }} className="text-sm font-bold text-pastel-pink hover:text-pink-400 underline decoration-2 underline-offset-4">
              Record Again ↺
            </button>
          </div>
        )}
        
        <p className="text-lg font-medium text-slate-400">
          {recording ? 'Recording... Tap to stop! 🎤' : audioUrl ? 'Listen to your voice! 🎧' : 'Tap the big button to start! 🎙️'}
        </p>
      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Star, Eye, Share2, Volume2, VolumeX } from 'lucide-react';
import { Story } from '../types';

interface StoryModalProps {
  story: Story | null;
  onClose: () => void;
  onStar: () => void;
}

export default function StoryModal({ story, onClose, onStar }: StoryModalProps) {
  const [muted, setMuted] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    if (story && story.music) {
      const audio = new Audio(story.music);
      audio.loop = true;
      audioRef.current = audio;
      if (!muted) {
        audio.play().catch((err) => console.log('Autoplay blocked:', err));
      }
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [story]);

  React.useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted]);

  if (!story) return null;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4 select-none">
      {/* Editorial Watermark in background of modal */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Close button - sharp editorial circle button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-11 h-11 bg-white hover:bg-[#F2EFE9] border-2 border-black text-black rounded-none flex items-center justify-center transition duration-200 z-50 cursor-pointer shadow-[2px_2px_0px_rgba(0,0,0,0.5)]"
      >
        <X className="w-5 h-5 stroke-[2.5px]" />
      </button>

      <div className="w-full max-w-[460px] bg-[#F9F7F2] border-2 border-black p-6 flex flex-col gap-4 relative shadow-[8px_8px_0px_#1A1A1A] rounded-none">
        
        {/* Progress bar */}
        <div className="w-full h-1.5 bg-neutral-200 rounded-none overflow-hidden border border-black">
          <div className="h-full bg-red-600 w-full animate-pulse" />
        </div>

        {/* User metadata header */}
        <div className="w-full flex items-center gap-3 px-1 border-b border-black pb-3">
          <img
            src={story.author.avatar}
            alt={story.author.name}
            className="w-10 h-10 rounded-none object-cover border border-black"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="text-sm font-bold text-black font-serif uppercase tracking-tight">{story.author.name}</div>
            <div className="text-[9px] text-neutral-500 font-mono font-bold uppercase tracking-wider">Eyes 42h Story</div>
          </div>

          {story.music && (
            <button
              onClick={() => setMuted(!muted)}
              className="ml-auto w-9 h-9 rounded-none border border-black flex items-center justify-center bg-white text-black hover:bg-[#F2EFE9] transition-colors cursor-pointer shadow-[2px_2px_0px_#1A1A1A]"
              title={muted ? "Ativar som" : "Desativar som"}
            >
              {muted ? <VolumeX className="w-4 h-4 text-red-600" /> : <Volume2 className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Image Display Frame with editorial newspaper layout */}
        <div className="w-full aspect-square bg-[#1A1A1A] rounded-none overflow-hidden border border-black relative flex items-center justify-center">
          <img
            src={story.src}
            alt="Story"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
          
          {/* Story text overlay */}
          {story.text && (
            <div className="absolute inset-x-4 bottom-4 p-4 text-center select-none pointer-events-none">
              <div className="bg-white border-2 border-black px-4 py-2 text-sm font-bold font-serif tracking-wide text-black shadow-[4px_4px_0px_#1A1A1A]">
                {story.text}
              </div>
            </div>
          )}
        </div>

        {/* Audio label info */}
        {story.music && (
          <div className="text-center">
            <span className="inline-block text-[10px] font-mono text-black font-bold uppercase bg-white border border-dashed border-black px-3 py-1">
              🎵 Trilha: {story.musicName || 'Música de fundo'}
            </span>
          </div>
        )}

        {/* Interactive action toolbar */}
        <div className="flex gap-4 items-center justify-center bg-white border border-black px-6 py-2.5 rounded-none shadow-[4px_4px_0px_#1A1A1A] mt-1">
          {/* Star action */}
          <button
            onClick={onStar}
            className={`flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider transition-all cursor-pointer ${
              story.starred ? 'text-red-600 font-black' : 'text-neutral-500 hover:text-black'
            }`}
          >
            <Star className={`w-4 h-4 ${story.starred ? 'fill-current text-red-600' : ''}`} />
            <span>{story.stars} Likes</span>
          </button>

          <span className="w-px h-4 bg-neutral-300" />

          {/* Views count */}
          <div className="flex items-center gap-1.5 text-xs font-bold font-mono uppercase text-neutral-500">
            <Eye className="w-4 h-4 text-black" />
            <span>{story.views} Views</span>
          </div>

          <span className="w-px h-4 bg-neutral-300" />

          {/* Share */}
          <button
            onClick={() => {
              console.log('Compartilhado no ecossistema Open MZ!');
              alert('Copiado para a área de transferência do Open MZ!');
            }}
            className="text-neutral-500 hover:text-black transition-all cursor-pointer text-xs font-bold font-mono uppercase"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

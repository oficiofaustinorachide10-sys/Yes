/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ZoomIn, ZoomOut, Check, X, Compass } from 'lucide-react';

interface CropperProps {
  imageSrc: string;
  onApply: (croppedDataUrl: string) => void;
  onCancel: () => void;
}

export default function Cropper({ imageSrc, onApply, onCancel }: CropperProps) {
  const [zoom, setZoom] = React.useState(1);
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });
  const [rotation, setRotation] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);
  const dragStart = React.useRef({ x: 0, y: 0 });

  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    const touch = e.touches[0];
    dragStart.current = { x: touch.clientX - offset.x, y: touch.clientY - offset.y };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    setOffset({
      x: touch.clientX - dragStart.current.x,
      y: touch.clientY - dragStart.current.y
    });
  };

  const handleApply = () => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Output size: square 800x800
      canvas.width = 800;
      canvas.height = 800;

      ctx.fillStyle = '#0a0a1a';
      ctx.fillRect(0, 0, 800, 800);

      ctx.save();
      ctx.translate(400, 400);
      ctx.rotate((rotation * Math.PI) / 180);

      // Scale calculations
      const scale = zoom * (800 / Math.min(img.width, img.height));
      const width = img.width * scale;
      const height = img.height * scale;

      // Draw centering and applying offset relative to scale
      ctx.drawImage(
        img,
        -width / 2 + offset.x,
        -height / 2 + offset.y,
        width,
        height
      );

      ctx.restore();

      const dataUrl = canvas.toDataURL('image/jpeg', 0.95);
      onApply(dataUrl);
    };
    img.src = imageSrc;
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-[9999] flex flex-col items-center justify-center p-4">
      {/* Header editorial look */}
      <div className="w-full max-w-[480px] bg-[#FAF8F5] border-2 border-black px-4 py-2 flex justify-between items-center text-xs font-mono text-black font-bold uppercase rounded-none">
        <span>CORTADOR DE IMAGEM // EDITORIAL</span>
        <button onClick={onCancel} className="cursor-pointer">
          <X className="w-4 h-4 hover:scale-110 text-black stroke-[2.5px]" />
        </button>
      </div>

      {/* Editor area container */}
      <div
        ref={containerRef}
        className="w-full max-w-[480px] aspect-square relative overflow-hidden bg-neutral-900 border-x-2 border-b-2 border-black flex items-center justify-center cursor-move rounded-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={() => setIsDragging(false)}
      >
        {/* Editorial framing targets - classic crop corners */}
        <div className="absolute inset-8 border border-dashed border-white/40 pointer-events-none z-10">
          <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-white" />
          <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-white" />
          <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-white" />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-white" />
          
          {/* Rule of thirds lines */}
          <div className="absolute inset-y-0 left-1/3 border-r border-white/10" />
          <div className="absolute inset-y-0 right-1/3 border-r border-white/10" />
          <div className="absolute inset-x-0 top-1/3 border-b border-white/10" />
          <div className="absolute inset-x-0 bottom-1/3 border-b border-white/10" />
        </div>

        {/* Dynamic Image under transformation */}
        <img
          src={imageSrc}
          alt="Para cortar"
          className="max-w-none origin-center pointer-events-none select-none transition-transform duration-75"
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg) scale(${zoom})`,
            maxHeight: '100%',
            maxWidth: '100%',
          }}
        />
      </div>

      {/* Controls panel */}
      <div className="w-full max-w-[480px] bg-[#FAF8F5] border-x-2 border-b-2 border-black p-5 flex flex-col gap-4 text-sm rounded-none shadow-[6px_6px_0px_#1A1A1A]">
        {/* Zoom adjustment */}
        <div className="flex items-center gap-3">
          <ZoomOut className="w-4 h-4 text-black" />
          <input
            type="range"
            min="1"
            max="4"
            step="0.05"
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            className="flex-1 h-1 bg-neutral-300 rounded-none appearance-none cursor-pointer accent-black"
          />
          <ZoomIn className="w-4 h-4 text-black" />
          <span className="text-xs font-mono text-black font-bold w-10 text-right">
            {Math.round(zoom * 100)}%
          </span>
        </div>

        {/* Rotation adjustment */}
        <div className="flex items-center gap-3">
          <Compass className="w-4 h-4 text-black" />
          <input
            type="range"
            min="0"
            max="360"
            step="90"
            value={rotation}
            onChange={(e) => setRotation(parseInt(e.target.value))}
            className="flex-1 h-1 bg-neutral-300 rounded-none appearance-none cursor-pointer accent-black"
          />
          <span className="text-xs font-mono text-black font-bold w-10 text-right">{rotation}°</span>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-2">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 bg-white border border-black hover:bg-neutral-100 text-black rounded-none font-mono font-bold text-xs transition-all shadow-[2px_2px_0px_#1A1A1A] cursor-pointer"
          >
            CANCELAR
          </button>
          <button
            onClick={handleApply}
            className="flex-1 py-2.5 bg-black text-white hover:bg-neutral-800 rounded-none font-bold text-xs font-mono transition-all shadow-[3px_3px_0px_rgba(0,0,0,0.2)] cursor-pointer border border-black"
          >
            CONFIRMAR CORTE
          </button>
        </div>
      </div>
    </div>
  );
}

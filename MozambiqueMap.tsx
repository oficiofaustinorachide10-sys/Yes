/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface Point {
  name: string;
  x: number;
  y: number;
}

const CAPITAL_AND_PROVINCES: Point[] = [
  { name: 'Niassa (Lichinga)', x: 140, y: 80 },
  { name: 'Cabo Delgado (Pemba)', x: 260, y: 70 },
  { name: 'Nampula', x: 250, y: 150 },
  { name: 'Zambézia (Quelimane)', x: 190, y: 220 },
  { name: 'Tete', x: 90, y: 180 },
  { name: 'Manica (Chimoio)', x: 100, y: 270 },
  { name: 'Sofala (Beira)', x: 130, y: 290 },
  { name: 'Inhambane', x: 135, y: 390 },
  { name: 'Gaza (Xai-Xai)', x: 80, y: 410 },
  { name: 'Maputo Cidade & Província', x: 60, y: 470 },
];

export default function MozambiqueMap() {
  const [hoveredNode, setHoveredNode] = React.useState<string | null>(null);

  return (
    <div className="relative flex flex-col items-center justify-center p-4 select-none" id="mozambique-map-section">
      <div className="text-center mb-3">
        <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-black border-b border-black pb-1">
          {hoveredNode ? `Região: ${hoveredNode}` : 'Mapa Interativo de Moçambique'}
        </span>
      </div>

      <div className="w-[300px] h-[520px] relative border-2 border-black bg-white rounded-none p-4 flex items-center justify-center overflow-hidden shadow-[4px_4px_0px_#1A1A1A]">
        {/* Background newsprint dots texture */}
        <div className="absolute inset-0 bg-[radial-gradient(#1a1a1a_0.5px,transparent_0.5px)] [background-size:12px_12px] opacity-[0.06] pointer-events-none" />

        {/* Customized Stylized Vector Mozambique Path */}
        <svg
          viewBox="0 0 320 540"
          className="w-full h-full"
          style={{ transform: 'translate3d(0, 0, 0)' }}
        >
          {/* Main print-style contour path of Mozambique */}
          <path
            d="M 120 40 
               C 130 50, 150 40, 160 30 
               C 180 20, 210 10, 230 20
               C 245 25, 255 40, 260 55
               C 265 70, 275 80, 280 95
               C 285 110, 270 120, 260 130
               C 240 150, 280 170, 260 190
               C 240 210, 210 210, 190 230
               C 170 250, 190 270, 175 290
               C 160 310, 150 330, 160 350
               C 170 370, 160 390, 150 410
               C 140 430, 125 450, 100 460
               C 80 470, 70 495, 60 510
               C 55 515, 48 515, 48 505
               L 52 470
               C 55 450, 65 440, 75 425
               C 85 410, 95 390, 95 375
               C 95 360, 80 340, 85 320
               C 90 300, 110 295, 115 280
               C 120 265, 110 250, 105 235
               C 100 220, 80 210, 70 195
               C 60 180, 65 165, 80 155
               C 95 145, 115 155, 130 160
               C 145 165, 160 150, 165 135
               C 170 120, 165 105, 160 90
               C 155 75, 135 70, 125 60
               Z"
            fill="#FAF8F5"
            stroke="#1A1A1A"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Connective ink mesh grid lines */}
          <path
            d="M 140 80 L 260 70 L 250 150 L 190 220 L 90 180 L 140 80 
               M 190 220 L 130 290 L 100 270 L 90 180
               M 130 290 L 135 390 L 80 410 L 100 270
               M 80 410 L 60 470"
            fill="none"
            stroke="#1A1A1A"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            opacity="0.25"
          />

          {/* Interactive node elements */}
          {CAPITAL_AND_PROVINCES.map((pt, idx) => (
            <g
              key={idx}
              onMouseEnter={() => setHoveredNode(pt.name)}
              onMouseLeave={() => setHoveredNode(null)}
              className="cursor-pointer"
            >
              {/* Outer stroke outline ring */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={hoveredNode === pt.name ? 9 : 5.5}
                fill="none"
                stroke={hoveredNode === pt.name ? '#E63946' : '#1A1A1A'}
                strokeWidth="1.5"
                className="transition-all duration-200"
              />
              {/* Solid dot */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={hoveredNode === pt.name ? 4.5 : 3}
                fill={hoveredNode === pt.name ? '#E63946' : '#1A1A1A'}
                className="transition-all duration-200"
              />
            </g>
          ))}
        </svg>

          {/* Floating vintage newspaper label */}
          {hoveredNode && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white border-2 border-black px-4 py-2 text-[10px] font-mono font-bold text-black shadow-[3px_3px_0px_#1A1A1A] uppercase tracking-wide whitespace-nowrap z-10">
              📍 {hoveredNode}
            </div>
          )}
      </div>
    </div>
  );
}

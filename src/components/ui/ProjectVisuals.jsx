import React from 'react';
import { motion } from 'framer-motion';

function AeroTwinVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#222031] border-b border-[#65A5B6]/20 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(101,165,182,0.26),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(149,199,168,0.22),transparent_50%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#EFF6D5]">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#433F5B]/85 border border-[#65A5B6]/45">
          <span className="w-1.5 h-1.5 rounded-full bg-[#95C7A8] animate-pulse" />
          UAV ENGINE DIGITAL TWIN
        </span>
        <span className="text-[#95C7A8]">LSTM • RUL</span>
      </div>

      <svg
        viewBox="0 0 360 110"
        className="relative z-10 w-full h-28"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="aeroWave" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#65A5B6" />
            <stop offset="55%" stopColor="#95C7A8" />
            <stop offset="100%" stopColor="#EFF6D5" />
          </linearGradient>
          <linearGradient id="aeroFill" x1="0" y1="20" x2="0" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#65A5B6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#65A5B6" stopOpacity="0" />
          </linearGradient>
        </defs>

        <line x1="12" y1="25" x2="348" y2="25" stroke="rgba(239,246,213,0.09)" strokeDasharray="3 4" />
        <line x1="12" y1="55" x2="348" y2="55" stroke="rgba(239,246,213,0.09)" strokeDasharray="3 4" />
        <line x1="12" y1="85" x2="348" y2="85" stroke="rgba(239,246,213,0.09)" strokeDasharray="3 4" />

        <path
          d="M16 72 C48 64, 72 30, 108 38 C144 46, 168 22, 206 34 C244 46, 272 64, 306 72 L344 82 L344 102 L16 102 Z"
          fill="url(#aeroFill)"
        />

        <motion.path
          d="M16 72 C48 64, 72 30, 108 38 C144 46, 168 22, 206 34 C244 46, 272 64, 306 72 L344 82"
          stroke="url(#aeroWave)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0.25, opacity: 0.7 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />

        <circle cx="108" cy="38" r="3.5" fill="#65A5B6" />
        <circle cx="206" cy="34" r="4" fill="#95C7A8" stroke="#222031" strokeWidth="1.5" />
        <circle cx="306" cy="72" r="3.5" fill="#EFF6D5" />

        <g transform="translate(308, 28)">
          <circle cx="0" cy="0" r="14" stroke="rgba(101,165,182,0.55)" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="5" fill="rgba(149,199,168,0.8)" />
          <line x1="-11" y1="0" x2="11" y2="0" stroke="rgba(239,246,213,0.55)" strokeWidth="1.2" />
          <line x1="0" y1="-11" x2="0" y2="11" stroke="rgba(239,246,213,0.55)" strokeWidth="1.2" />
        </g>
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#d5ddc1]">
        <span>Fault Detection Pipeline</span>
        <span className="text-[#65A5B6]">Telemetry Stream</span>
      </div>
    </div>
  );
}

function SafeHerVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#262336] border-b border-[#65A5B6]/20 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(149,199,168,0.24),transparent_60%),radial-gradient(circle_at_85%_20%,rgba(101,165,182,0.22),transparent_45%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#EFF6D5]">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#433F5B]/85 border border-[#95C7A8]/50">
          <span className="w-1.5 h-1.5 rounded-full bg-[#95C7A8] animate-ping" />
          SAFETY BEACON
        </span>
        <span className="text-[#65A5B6]">SOS • LIVE GPS</span>
      </div>

      <div className="relative z-10 flex items-center justify-center my-1">
        <svg viewBox="0 0 260 110" className="w-full h-28" fill="none" aria-hidden="true">
          <circle cx="130" cy="55" r="46" stroke="rgba(101,165,182,0.3)" strokeDasharray="4 4" />
          <circle cx="130" cy="55" r="31" stroke="rgba(149,199,168,0.45)" />
          <circle cx="130" cy="55" r="18" fill="rgba(101,165,182,0.24)" stroke="#95C7A8" strokeWidth="1.5" />
          <text
            x="130"
            y="59"
            textAnchor="middle"
            fill="#EFF6D5"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            SOS
          </text>

          <line x1="130" y1="55" x2="54" y2="30" stroke="rgba(101,165,182,0.55)" strokeWidth="1.2" />
          <line x1="130" y1="55" x2="206" y2="32" stroke="rgba(149,199,168,0.6)" strokeWidth="1.2" />
          <line x1="130" y1="55" x2="200" y2="85" stroke="rgba(101,165,182,0.55)" strokeWidth="1.2" />

          <rect x="26" y="18" width="54" height="22" rx="6" fill="#433F5B" stroke="rgba(101,165,182,0.55)" />
          <text x="53" y="32" textAnchor="middle" fill="#EFF6D5" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Contacts
          </text>

          <rect x="180" y="20" width="56" height="22" rx="6" fill="#433F5B" stroke="rgba(149,199,168,0.55)" />
          <text x="208" y="34" textAnchor="middle" fill="#95C7A8" fontSize="8" fontFamily="JetBrains Mono, monospace">
            AI Help
          </text>

          <rect x="174" y="74" width="60" height="22" rx="6" fill="#433F5B" stroke="rgba(101,165,182,0.55)" />
          <text x="204" y="88" textAnchor="middle" fill="#EFF6D5" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Location
          </text>
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#d5ddc1]">
        <span>Emergency Dispatch</span>
        <span className="text-[#95C7A8]">Mobile + API</span>
      </div>
    </div>
  );
}

function DocuQuizVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#222031] border-b border-[#65A5B6]/20 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(101,165,182,0.24),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(149,199,168,0.2),transparent_50%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#EFF6D5]">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#433F5B]/85 border border-[#65A5B6]/45">
          PDF → QUIZ ENGINE
        </span>
        <span className="text-[#95C7A8]">FLASK • PYPDF2</span>
      </div>

      <div className="relative z-10 grid grid-cols-11 items-center gap-2 my-1">
        <div className="col-span-5 rounded-lg border border-[#EFF6D5]/15 bg-[#433F5B]/65 p-2.5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#65A5B6]/30 text-[#EFF6D5]">
              NOTES.PDF
            </span>
            <span className="w-2 h-2 rounded-full bg-[#95C7A8]" />
          </div>
          <div className="h-1.5 w-full rounded bg-[#65A5B6]/70" />
          <div className="h-1.5 w-4/5 rounded bg-[#95C7A8]/55" />
          <div className="h-1.5 w-11/12 rounded bg-[#65A5B6]/45" />
          <div className="h-1.5 w-3/5 rounded bg-[#95C7A8]/40" />
        </div>

        <div className="col-span-1 flex justify-center text-[#95C7A8] font-mono text-sm">
          →
        </div>

        <div className="col-span-5 rounded-lg border border-[#65A5B6]/45 bg-[#65A5B6]/15 p-2.5 space-y-1.5">
          <div className="text-[9px] font-mono text-[#EFF6D5]">QUIZ & SUMMARY</div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-[#65A5B6]" />
            <span className="h-1.5 flex-1 rounded bg-[#65A5B6]/50" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#95C7A8] border border-[#EFF6D5]" />
            <span className="h-1.5 flex-1 rounded bg-[#95C7A8]/80" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-[#65A5B6]" />
            <span className="h-1.5 flex-1 rounded bg-[#65A5B6]/50" />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#d5ddc1]">
        <span>Study Material Parser</span>
        <span className="text-[#65A5B6]">Interactive Recall</span>
      </div>
    </div>
  );
}

function SignBridgeVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#252234] border-b border-[#65A5B6]/20 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(149,199,168,0.24),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(101,165,182,0.24),transparent_50%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#EFF6D5]">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#433F5B]/85 border border-[#95C7A8]/50">
          MEDIAPIPE • ISL CV
        </span>
        <span className="text-[#65A5B6]">21 LANDMARKS</span>
      </div>

      <svg viewBox="0 0 320 110" className="relative z-10 w-full h-28" fill="none" aria-hidden="true">
        <rect
          x="30"
          y="10"
          width="112"
          height="90"
          rx="10"
          stroke="rgba(149,199,168,0.45)"
          strokeDasharray="4 4"
        />
        <g stroke="#65A5B6" strokeWidth="1.6" strokeLinecap="round">
          <line x1="86" y1="88" x2="62" y2="70" />
          <line x1="62" y1="70" x2="52" y2="54" />
          <line x1="86" y1="88" x2="74" y2="52" />
          <line x1="74" y1="52" x2="72" y2="28" />
          <line x1="86" y1="88" x2="88" y2="48" />
          <line x1="88" y1="48" x2="90" y2="22" />
          <line x1="86" y1="88" x2="104" y2="52" />
          <line x1="104" y1="52" x2="110" y2="28" />
          <line x1="86" y1="88" x2="118" y2="62" />
          <line x1="118" y1="62" x2="126" y2="44" />
        </g>
        {[
          [86, 88],
          [62, 70],
          [52, 54],
          [74, 52],
          [72, 28],
          [88, 48],
          [90, 22],
          [104, 52],
          [110, 28],
          [118, 62],
          [126, 44],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={idx === 0 ? 4 : 2.8}
            fill={idx % 2 === 0 ? '#95C7A8' : '#EFF6D5'}
          />
        ))}

        <path d="M150 55 H182" stroke="rgba(149,199,168,0.65)" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="184" y="24" width="114" height="62" rx="10" fill="rgba(67,63,91,0.75)" stroke="rgba(101,165,182,0.5)" />
        <text x="196" y="45" fill="#95C7A8" fontSize="8" fontFamily="JetBrains Mono, monospace">
          LSTM + PYTTSX3
        </text>
        <text x="196" y="64" fill="#EFF6D5" fontSize="11" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          &quot;Hello / Namaste&quot;
        </text>
        <rect x="196" y="72" width="64" height="3" rx="1.5" fill="#65A5B6" fillOpacity="0.85" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#d5ddc1]">
        <span>Sign Gesture + Speech</span>
        <span className="text-[#95C7A8]">OpenCV + Keras</span>
      </div>
    </div>
  );
}

function NoteFlowVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#262336] border-b border-[#65A5B6]/20 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(101,165,182,0.24),transparent_55%),radial-gradient(circle_at_25%_75%,rgba(149,199,168,0.22),transparent_50%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#EFF6D5]">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#433F5B]/85 border border-[#65A5B6]/45">
          GEMINI FLOW SYNTHESIS
        </span>
        <span className="text-[#95C7A8]">PDF → GRAPH</span>
      </div>

      <svg viewBox="0 0 320 110" className="relative z-10 w-full h-28" fill="none" aria-hidden="true">
        <path d="M160 28 V44" stroke="#65A5B6" strokeWidth="1.5" />
        <path d="M160 44 H76 V56" stroke="#95C7A8" strokeWidth="1.5" />
        <path d="M160 44 H244 V56" stroke="#65A5B6" strokeWidth="1.5" />
        <path d="M76 78 V90" stroke="#95C7A8" strokeWidth="1.3" strokeDasharray="3 2" />
        <path d="M244 78 V90" stroke="#65A5B6" strokeWidth="1.3" strokeDasharray="3 2" />

        <rect x="108" y="8" width="104" height="22" rx="6" fill="#433F5B" stroke="#EFF6D5" strokeWidth="1.1" />
        <text x="160" y="22" textAnchor="middle" fill="#EFF6D5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          PDF Document
        </text>

        <rect x="28" y="56" width="96" height="22" rx="6" fill="#322f46" stroke="#95C7A8" strokeWidth="1.2" />
        <text x="76" y="70" textAnchor="middle" fill="#95C7A8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          Key Summary
        </text>

        <rect x="196" y="56" width="96" height="22" rx="6" fill="#433F5B" stroke="#65A5B6" strokeWidth="1.2" />
        <text x="244" y="70" textAnchor="middle" fill="#EFF6D5" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          Flowchart Tree
        </text>

        <rect x="44" y="88" width="64" height="14" rx="4" fill="rgba(149,199,168,0.28)" />
        <rect x="212" y="88" width="64" height="14" rx="4" fill="rgba(101,165,182,0.28)" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#d5ddc1]">
        <span>Structured Knowledge Map</span>
        <span className="text-[#65A5B6]">Gemini + MongoDB</span>
      </div>
    </div>
  );
}

const VISUAL_MAP = {
  aerotwin: AeroTwinVisual,
  safeher: SafeHerVisual,
  docuquiz: DocuQuizVisual,
  signbridge: SignBridgeVisual,
  noteflow: NoteFlowVisual,
};

export default function ProjectVisual({ visualType }) {
  const VisualComponent = VISUAL_MAP[visualType] || AeroTwinVisual;
  return <VisualComponent />;
}

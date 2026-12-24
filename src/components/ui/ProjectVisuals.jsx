import React from 'react';
import { motion } from 'framer-motion';

function AeroTwinVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#070b14] border-b border-white/10 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(56,189,248,0.22),transparent_55%),radial-gradient(circle_at_20%_80%,rgba(124,58,237,0.2),transparent_50%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-sky-300/90">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-400/25">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          UAV ENGINE DIGITAL TWIN
        </span>
        <span className="text-slate-400">LSTM • RUL</span>
      </div>

      {/* Telemetry & RUL Curve SVG */}
      <svg
        viewBox="0 0 360 110"
        className="relative z-10 w-full h-28"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="aeroWave" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="aeroFill" x1="0" y1="20" x2="0" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        <line x1="12" y1="25" x2="348" y2="25" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
        <line x1="12" y1="55" x2="348" y2="55" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
        <line x1="12" y1="85" x2="348" y2="85" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />

        {/* Area fill under telemetry curve */}
        <path
          d="M16 72 C48 64, 72 30, 108 38 C144 46, 168 22, 206 34 C244 46, 272 64, 306 72 L344 82 L344 102 L16 102 Z"
          fill="url(#aeroFill)"
        />

        {/* Animated curve */}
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

        {/* Sensor nodes */}
        <circle cx="108" cy="38" r="3.5" fill="#38bdf8" />
        <circle cx="206" cy="34" r="4" fill="#a855f7" stroke="#070b14" strokeWidth="1.5" />
        <circle cx="306" cy="72" r="3.5" fill="#818cf8" />

        {/* Turbine miniature */}
        <g transform="translate(308, 28)">
          <circle cx="0" cy="0" r="14" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="5" fill="rgba(168,85,247,0.6)" />
          <line x1="-11" y1="0" x2="11" y2="0" stroke="rgba(56,189,248,0.5)" strokeWidth="1.2" />
          <line x1="0" y1="-11" x2="0" y2="11" stroke="rgba(56,189,248,0.5)" strokeWidth="1.2" />
        </g>
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Fault Detection Pipeline</span>
        <span className="text-sky-300">Telemetry Stream</span>
      </div>
    </div>
  );
}

function SafeHerVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#0c0714] border-b border-white/10 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(168,85,247,0.24),transparent_60%),radial-gradient(circle_at_85%_20%,rgba(236,72,153,0.16),transparent_45%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-purple-300">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-purple-500/15 border border-purple-400/30">
          <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-ping" />
          SAFETY BEACON
        </span>
        <span className="text-slate-400">SOS • LIVE GPS</span>
      </div>

      {/* Radar & SOS Hub */}
      <div className="relative z-10 flex items-center justify-center my-1">
        <svg viewBox="0 0 260 110" className="w-full h-28" fill="none" aria-hidden="true">
          <circle cx="130" cy="55" r="46" stroke="rgba(168,85,247,0.18)" strokeDasharray="4 4" />
          <circle cx="130" cy="55" r="31" stroke="rgba(192,132,252,0.3)" />
          <circle cx="130" cy="55" r="18" fill="rgba(168,85,247,0.2)" stroke="#c084fc" strokeWidth="1.5" />
          <text
            x="130"
            y="59"
            textAnchor="middle"
            fill="#f5d0fe"
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            SOS
          </text>

          {/* Trusted contact nodes */}
          <line x1="130" y1="55" x2="54" y2="30" stroke="rgba(192,132,252,0.35)" strokeWidth="1.2" />
          <line x1="130" y1="55" x2="206" y2="32" stroke="rgba(56,189,248,0.35)" strokeWidth="1.2" />
          <line x1="130" y1="55" x2="200" y2="85" stroke="rgba(192,132,252,0.35)" strokeWidth="1.2" />

          <rect x="26" y="18" width="54" height="22" rx="6" fill="#171126" stroke="rgba(192,132,252,0.35)" />
          <text x="53" y="32" textAnchor="middle" fill="#e9d5ff" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Contacts
          </text>

          <rect x="180" y="20" width="56" height="22" rx="6" fill="#171126" stroke="rgba(56,189,248,0.35)" />
          <text x="208" y="34" textAnchor="middle" fill="#bae6fd" fontSize="8" fontFamily="JetBrains Mono, monospace">
            AI Help
          </text>

          <rect x="174" y="74" width="60" height="22" rx="6" fill="#171126" stroke="rgba(232,121,249,0.35)" />
          <text x="204" y="88" textAnchor="middle" fill="#f5d0fe" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Location
          </text>
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Emergency Dispatch</span>
        <span className="text-purple-300">Mobile + API</span>
      </div>
    </div>
  );
}

function DocuQuizVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#090a16] border-b border-white/10 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(124,58,237,0.22),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(56,189,248,0.18),transparent_50%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-violet-300">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-violet-500/15 border border-violet-400/30">
          PDF → QUIZ ENGINE
        </span>
        <span className="text-slate-400">FLASK • PYPDF2</span>
      </div>

      {/* Document to Quiz UI illustration */}
      <div className="relative z-10 grid grid-cols-11 items-center gap-2 my-1">
        {/* PDF Card */}
        <div className="col-span-5 rounded-lg border border-white/10 bg-white/[0.04] p-2.5 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-200">
              NOTES.PDF
            </span>
            <span className="w-2 h-2 rounded-full bg-violet-400" />
          </div>
          <div className="h-1.5 w-full rounded bg-slate-600/60" />
          <div className="h-1.5 w-4/5 rounded bg-slate-700/60" />
          <div className="h-1.5 w-11/12 rounded bg-slate-700/50" />
          <div className="h-1.5 w-3/5 rounded bg-slate-700/50" />
        </div>

        {/* Connector arrow */}
        <div className="col-span-1 flex justify-center text-sky-400 font-mono text-sm">
          →
        </div>

        {/* Quiz Card */}
        <div className="col-span-5 rounded-lg border border-sky-400/25 bg-sky-500/[0.07] p-2.5 space-y-1.5">
          <div className="text-[9px] font-mono text-sky-300">QUIZ & SUMMARY</div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-slate-500" />
            <span className="h-1.5 flex-1 rounded bg-slate-600/60" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400/80 border border-sky-300" />
            <span className="h-1.5 flex-1 rounded bg-sky-300/60" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-slate-500" />
            <span className="h-1.5 flex-1 rounded bg-slate-600/60" />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Study Material Parser</span>
        <span className="text-violet-300">Interactive Recall</span>
      </div>
    </div>
  );
}

function SignBridgeVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#070d14] border-b border-white/10 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,211,238,0.2),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(168,85,247,0.2),transparent_50%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-cyan-300">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/25">
          MEDIAPIPE • ISL CV
        </span>
        <span className="text-slate-400">21 LANDMARKS</span>
      </div>

      {/* Hand Skeleton Keypoint Mesh */}
      <svg viewBox="0 0 320 110" className="relative z-10 w-full h-28" fill="none" aria-hidden="true">
        {/* Bounding frame */}
        <rect
          x="30"
          y="10"
          width="112"
          height="90"
          rx="10"
          stroke="rgba(34,211,238,0.35)"
          strokeDasharray="4 4"
        />
        {/* Hand skeleton lines */}
        <g stroke="#22d3ee" strokeWidth="1.6" strokeLinecap="round">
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
        {/* Keypoints */}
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
            fill={idx % 2 === 0 ? '#a855f7' : '#22d3ee'}
          />
        ))}

        {/* Translation stream box */}
        <path d="M150 55 H182" stroke="rgba(168,85,247,0.6)" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="184" y="24" width="114" height="62" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(168,85,247,0.35)" />
        <text x="196" y="45" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono, monospace">
          LSTM CLASSIFIER
        </text>
        <text x="196" y="64" fill="#e2e8f0" fontSize="11" fontWeight="600" fontFamily="Space Grotesk, sans-serif">
          &quot;Hello / Namaste&quot;
        </text>
        <rect x="196" y="72" width="64" height="3" rx="1.5" fill="#22d3ee" fillOpacity="0.65" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Sign Gesture Recognition</span>
        <span className="text-cyan-300">OpenCV + Keras</span>
      </div>
    </div>
  );
}

function NoteFlowVisual() {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-[#080915] border-b border-white/10 p-4 flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(99,102,241,0.24),transparent_55%),radial-gradient(circle_at_25%_75%,rgba(56,189,248,0.16),transparent_50%)]"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-indigo-300">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-indigo-500/15 border border-indigo-400/30">
          GEMINI FLOW SYNTHESIS
        </span>
        <span className="text-slate-400">PDF → GRAPH</span>
      </div>

      {/* Directed Flowchart SVG */}
      <svg viewBox="0 0 320 110" className="relative z-10 w-full h-28" fill="none" aria-hidden="true">
        {/* Edges */}
        <path d="M160 28 V44" stroke="#818cf8" strokeWidth="1.5" />
        <path d="M160 44 H76 V56" stroke="#38bdf8" strokeWidth="1.5" />
        <path d="M160 44 H244 V56" stroke="#a855f7" strokeWidth="1.5" />
        <path d="M76 78 V90" stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="3 2" />
        <path d="M244 78 V90" stroke="#a855f7" strokeWidth="1.3" strokeDasharray="3 2" />

        {/* Root node */}
        <rect x="108" y="8" width="104" height="22" rx="6" fill="#13162d" stroke="#818cf8" strokeWidth="1.2" />
        <text x="160" y="22" textAnchor="middle" fill="#e0e7ff" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          PDF Document
        </text>

        {/* Branch 1 */}
        <rect x="28" y="56" width="96" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="76" y="70" textAnchor="middle" fill="#bae6fd" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          Key Summary
        </text>

        {/* Branch 2 */}
        <rect x="196" y="56" width="96" height="22" rx="6" fill="#17112a" stroke="#a855f7" strokeWidth="1.2" />
        <text x="244" y="70" textAnchor="middle" fill="#e9d5ff" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          Flowchart Tree
        </text>

        {/* Leaf pills */}
        <rect x="44" y="88" width="64" height="14" rx="4" fill="rgba(56,189,248,0.14)" />
        <rect x="212" y="88" width="64" height="14" rx="4" fill="rgba(168,85,247,0.14)" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span>Structured Knowledge Map</span>
        <span className="text-indigo-300">Gemini + MongoDB</span>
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

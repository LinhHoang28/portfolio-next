import type { ProjectCategory } from '@/content/types';

function UavDynamicsSchematic() {
  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* 3D Isometric Axes */}
      <line x1="88" y1="168" x2="88" y2="38" className="stroke-foreground/35" strokeWidth="1.2" />
      <line x1="88" y1="168" x2="328" y2="168" className="stroke-foreground/35" strokeWidth="1.2" />
      <line x1="88" y1="168" x2="42" y2="202" className="stroke-foreground/35" strokeWidth="1.2" />
      <text x="95" y="45" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        Z (m)
      </text>
      <text x="310" y="184" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        X (m)
      </text>
      <text x="24" y="206" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        Y
      </text>

      {/* Reference grid lines */}
      <path
        d="M88 124 H316 M88 80 H316 M160 168 V54 M236 168 V54"
        className="stroke-border"
        strokeWidth="0.9"
        strokeDasharray="3 4"
      />

      {/* Ground projection shadow */}
      <path
        d="M96 166 C 142 152, 180 184, 228 164 C 266 148, 290 156, 314 148"
        className="stroke-foreground/20"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />

      {/* 3D Flight trajectory */}
      <path
        d="M96 154 C 138 118, 174 144, 214 96 C 246 58, 282 72, 314 48"
        className="stroke-tech-accent"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Waypoints */}
      <circle cx="96" cy="154" r="3.5" className="fill-foreground/60" />
      <circle cx="214" cy="96" r="4" className="fill-tech-accent" />
      <circle cx="314" cy="48" r="4.5" className="fill-emerald-500" />

      {/* Roll / Pitch / Yaw Attitude Frame at Waypoint */}
      <g transform="translate(214 96)">
        <line x1="-22" y1="8" x2="22" y2="-8" className="stroke-foreground/75" strokeWidth="1.6" />
        <line x1="-10" y1="-16" x2="10" y2="16" className="stroke-amber-500" strokeWidth="1.4" />
        <text x="16" y="-12" className="fill-tech-accent font-sans tabular-nums text-[9px]">
          ψ · θ · φ
        </text>
      </g>

      <text x="18" y="22" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        6-DOF TRAJECTORY · RK4 SOLVER
      </text>
    </svg>
  );
}

function EegBciSchematic() {
  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Classification Highlight Window */}
      <rect
        x="184"
        y="36"
        width="108"
        height="156"
        rx="4"
        className="fill-tech-accent/[0.08] stroke-tech-accent/35"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <text
        x="192"
        y="50"
        className="fill-tech-accent font-sans tabular-nums text-[9px]"
      >
        MI WINDOW · CLASSIFY
      </text>

      {/* Channel C3 */}
      <text x="18" y="76" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        C3
      </text>
      <path
        d="M44 74 Q 56 58, 68 74 T 92 74 T 116 74 T 140 74 T 164 74 T 188 70 T 212 76 T 236 62 T 260 80 T 284 72 T 308 74 T 332 74 T 356 74 T 380 74"
        className="stroke-foreground/55"
        strokeWidth="1.4"
      />

      {/* Channel Cz (Primary Alpha/Beta response) */}
      <text x="18" y="122" className="fill-tech-accent font-sans tabular-nums text-[10px]">
        Cz
      </text>
      <path
        d="M44 120 Q 56 106, 68 120 T 92 120 T 116 120 T 140 120 T 164 120 T 188 100 T 212 138 T 236 96 T 260 134 T 284 114 T 308 120 T 332 120 T 356 120 T 380 120"
        className="stroke-tech-accent"
        strokeWidth="2"
      />

      {/* Channel C4 */}
      <text x="18" y="168" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        C4
      </text>
      <path
        d="M44 166 Q 56 154, 68 166 T 92 166 T 116 166 T 140 166 T 164 166 T 188 158 T 212 172 T 236 154 T 260 176 T 284 164 T 308 166 T 332 166 T 356 166 T 380 166"
        className="stroke-emerald-500/80"
        strokeWidth="1.4"
      />

      <text x="18" y="22" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        EEG BANDPASS · α (8–12 Hz) · β (13–30 Hz)
      </text>
    </svg>
  );
}

function CoordinateScannerSchematic() {
  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* 3-Axis Mechanical Frame */}
      <rect x="74" y="42" width="252" height="150" rx="4" className="stroke-foreground/25" strokeWidth="1.2" />
      <line x1="74" y1="74" x2="326" y2="74" className="stroke-foreground/45" strokeWidth="2" />
      <rect x="186" y="64" width="28" height="20" rx="2" className="fill-card stroke-tech-accent" strokeWidth="1.5" />

      {/* Optical / Laser triangulation beam */}
      <line x1="200" y1="84" x2="200" y2="144" className="stroke-tech-accent" strokeWidth="1.4" strokeDasharray="3 2" />
      <line x1="200" y1="144" x2="232" y2="84" className="stroke-emerald-500/75" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* Scanned 3D surface mesh */}
      <path
        d="M126 166 Q 162 128, 200 144 T 274 156"
        className="stroke-foreground/65"
        strokeWidth="1.8"
      />
      <circle cx="156" cy="144" r="2.2" className="fill-tech-accent" />
      <circle cx="200" cy="144" r="3" className="fill-emerald-500" />
      <circle cx="242" cy="150" r="2.2" className="fill-tech-accent" />

      <text x="18" y="22" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        3-AXIS GANTRY · SURFACE RECONSTRUCTION
      </text>
    </svg>
  );
}

function EmbeddedCircuitSchematic() {
  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <path d="M56 112 H118 M152 112 H214 M248 112 H286" className="stroke-foreground/45" strokeWidth="1.5" />
      {/* IR Sensor Pair */}
      <circle cx="135" cy="112" r="17" className="fill-card stroke-tech-accent" strokeWidth="1.5" />
      <path d="M128 112 H142 M137 107 L142 112 L137 117" className="stroke-tech-accent" strokeWidth="1.4" />
      {/* Schmitt Trigger / Counter IC */}
      <rect x="214" y="88" width="34" height="48" rx="3" className="fill-card stroke-foreground/50" strokeWidth="1.5" />
      <text x="223" y="116" className="fill-muted-foreground font-sans tabular-nums text-[9px]">
        CNT
      </text>
      {/* 7-Segment Display */}
      <rect x="286" y="84" width="60" height="56" rx="4" className="fill-muted/60 stroke-foreground/45" strokeWidth="1.4" />
      <text x="300" y="120" className="fill-emerald-500 font-sans tabular-nums text-[22px] font-bold">
        042
      </text>
      <text x="18" y="22" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        IR PULSE COUNTER · 7-SEG DIGITAL LOGIC
      </text>
    </svg>
  );
}

function SoftwareArchitectureSchematic() {
  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <rect x="44" y="64" width="96" height="40" rx="6" className="fill-card stroke-tech-accent/60" strokeWidth="1.4" />
      <text x="64" y="88" className="fill-foreground font-sans tabular-nums text-[11px]">
        Route / Hub
      </text>
      <path d="M140 84 H176 V64 H206 M176 84 V144 H206" className="stroke-foreground/40" strokeWidth="1.4" />
      <rect x="206" y="46" width="140" height="36" rx="6" className="fill-card stroke-foreground/35" strokeWidth="1.3" />
      <text x="224" y="68" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        Core Module · OOP
      </text>
      <rect x="206" y="126" width="140" height="36" rx="6" className="fill-card stroke-emerald-500/50" strokeWidth="1.3" />
      <text x="224" y="148" className="fill-emerald-600 font-sans tabular-nums text-[10px] dark:fill-emerald-400">
        Dispatch Stream
      </text>
      <text x="18" y="22" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        MODULAR SYSTEM ARCHITECTURE
      </text>
    </svg>
  );
}

function AiMetricsSchematic() {
  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <line x1="68" y1="176" x2="68" y2="54" className="stroke-foreground/35" strokeWidth="1.2" />
      <line x1="68" y1="176" x2="214" y2="176" className="stroke-foreground/35" strokeWidth="1.2" />
      <line x1="68" y1="176" x2="210" y2="58" className="stroke-border" strokeWidth="1.1" strokeDasharray="4 4" />
      <path d="M68 176 Q 78 68, 210 58" className="stroke-tech-accent" strokeWidth="2.2" />
      {/* Feature bars */}
      <g transform="translate(242 74)">
        <rect x="0" y="0" width="112" height="10" rx="2" className="fill-tech-accent/80" />
        <rect x="0" y="24" width="84" height="10" rx="2" className="fill-tech-accent/55" />
        <rect x="0" y="48" width="62" height="10" rx="2" className="fill-foreground/30" />
        <rect x="0" y="72" width="44" height="10" rx="2" className="fill-foreground/20" />
      </g>
      <text x="18" y="22" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        ROC-AUC · FEATURE ATTRIBUTION
      </text>
    </svg>
  );
}

function FinancePlannerSchematic() {
  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Donut chart card */}
      <rect x="38" y="46" width="136" height="136" rx="8" className="fill-card stroke-border" strokeWidth="1.2" />
      <circle cx="106" cy="114" r="36" className="stroke-muted" strokeWidth="12" />
      <circle
        cx="106"
        cy="114"
        r="36"
        className="stroke-tech-accent"
        strokeWidth="12"
        strokeDasharray="135 226"
        strokeLinecap="round"
        transform="rotate(-90 106 114)"
      />
      <circle
        cx="106"
        cy="114"
        r="36"
        className="stroke-emerald-500/85"
        strokeWidth="12"
        strokeDasharray="58 226"
        strokeDashoffset="-142"
        strokeLinecap="round"
        transform="rotate(-90 106 114)"
      />
      <text x="106" y="118" textAnchor="middle" className="fill-foreground font-sans tabular-nums text-[11px] font-semibold">
        VND INT
      </text>

      {/* Wishlist milestone progress bars */}
      <rect x="194" y="46" width="168" height="136" rx="8" className="fill-card stroke-border" strokeWidth="1.2" />
      <text x="212" y="70" className="fill-muted-foreground font-sans tabular-nums text-[9px] font-semibold">
        WISHLIST MILESTONES
      </text>
      <rect x="212" y="84" width="132" height="8" rx="4" className="fill-muted" />
      <rect x="212" y="84" width="132" height="8" rx="4" className="fill-emerald-500/85" />
      <rect x="212" y="110" width="132" height="8" rx="4" className="fill-muted" />
      <rect x="212" y="110" width="99" height="8" rx="4" className="fill-tech-accent" />
      <rect x="212" y="136" width="132" height="8" rx="4" className="fill-muted" />
      <rect x="212" y="136" width="66" height="8" rx="4" className="fill-tech-accent/65" />
      <text x="212" y="164" className="fill-muted-foreground font-sans tabular-nums text-[9px]">
        50% · 75% · 100%
      </text>

      <text x="18" y="22" className="fill-muted-foreground font-sans tabular-nums text-[10px]">
        FINANCE PLANNER · NEXT.JS + PRISMA
      </text>
    </svg>
  );
}

export function ProjectSchematic({
  slug,
  category,
}: {
  slug?: string;
  category: ProjectCategory[];
}) {
  if (slug === 'uav-flight-dynamics-simulation') return <UavDynamicsSchematic />;
  if (slug === 'eeg-based-brain-computer-interface-for-uav-control') {
    return <EegBciSchematic />;
  }
  if (slug === '3d-coordinate-scanning-machine-design-and-prototyping') {
    return <CoordinateScannerSchematic />;
  }
  if (slug === 'infrared-product-counter-circuit') {
    return <EmbeddedCircuitSchematic />;
  }
  if (slug === 'machine-learning-for-stroke-risk-prediction') {
    return <AiMetricsSchematic />;
  }
  if (slug === 'finance-planner') {
    return <FinancePlannerSchematic />;
  }
  if (
    slug === 'object-oriented-logistics-management-system' ||
    slug === 'portfolio'
  ) {
    return <SoftwareArchitectureSchematic />;
  }

  const primary = category[0] ?? 'web';
  if (primary === 'simulation') return <UavDynamicsSchematic />;
  if (primary === 'signal-processing') return <EegBciSchematic />;
  if (primary === 'embedded' || primary === 'image-processing') {
    return <CoordinateScannerSchematic />;
  }
  if (primary === 'ai') return <AiMetricsSchematic />;
  return <SoftwareArchitectureSchematic />;
}

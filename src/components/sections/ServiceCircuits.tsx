// Custom circuit-style SVG graphics for each service card.
// Built from the same circuit-board aesthetic as the logo -- traces, nodes, corner brackets.
// Hover effects are pure CSS opacity transitions (compositor-only, no JS, no will-change).

export function WebCircuit() {
  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      {/* -- Left routing traces -- entering from left edge, jogging into the frame */}
      <polyline
        points="0,22 30,22 30,14 60,14"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="0" y1="40" x2="60" y2="40"
        stroke="#176331" strokeWidth="0.9" strokeLinecap="round"
      />
      <polyline
        points="0,58 30,58 30,66 60,66"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="22" r="2" fill="#176331" />
      <circle cx="30" cy="58" r="2" fill="#176331" />

      {/* -- Right routing traces -- exiting from frame to right edge */}
      <polyline
        points="220,14 250,14 250,22 280,22"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="220" y1="40" x2="280" y2="40"
        stroke="#176331" strokeWidth="0.9" strokeLinecap="round"
      />
      <polyline
        points="220,66 250,66 250,58 280,58"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="250" cy="22" r="2" fill="#176331" />
      <circle cx="250" cy="58" r="2" fill="#176331" />

      {/* -- Browser window frame -- corner brackets in brand lime */}
      {/* Top-left */}
      <path
        d="M 74 8 L 60 8 L 60 22"
        stroke="#8abe53" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Top-right */}
      <path
        d="M 206 8 L 220 8 L 220 22"
        stroke="#8abe53" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Bottom-left */}
      <path
        d="M 60 66 L 60 78 L 74 78"
        stroke="#8abe53" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Bottom-right */}
      <path
        d="M 206 78 L 220 78 L 220 66"
        stroke="#8abe53" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />

      {/* Frame side edges connecting brackets (where mid-traces attach) */}
      <line
        x1="60" y1="22" x2="60" y2="66"
        stroke="#176331" strokeWidth="0.75" opacity="0.6"
      />
      <line
        x1="220" y1="22" x2="220" y2="66"
        stroke="#176331" strokeWidth="0.75" opacity="0.6"
      />

      {/* Chrome toolbar strip */}
      <line
        x1="60" y1="22" x2="220" y2="22"
        stroke="#8abe53" strokeWidth="0.75" opacity="0.65"
      />

      {/* Browser control dots */}
      <circle cx="72" cy="15" r="2" stroke="#8abe53" strokeWidth="1" fill="none" opacity="0.7" />
      <circle cx="80" cy="15" r="2" stroke="#8abe53" strokeWidth="1" fill="none" opacity="0.7" />
      <circle cx="88" cy="15" r="2" stroke="#8abe53" strokeWidth="1" fill="none" opacity="0.7" />

      {/* URL bar */}
      <rect
        x="97" y="11" width="78" height="8" rx="2.5"
        stroke="#176331" strokeWidth="0.8" opacity="0.65"
      />

      {/* Two-column layout divider */}
      <line
        x1="140" y1="26" x2="140" y2="74"
        stroke="#176331" strokeWidth="0.7"
        strokeDasharray="2 3" opacity="0.6"
      />

      {/* Left content column -- navigation/copy traces */}
      <line x1="66" y1="32" x2="132" y2="32" stroke="#176331" strokeWidth="1"    opacity="0.8" />
      <line x1="66" y1="40" x2="120" y2="40" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="66" y1="46" x2="132" y2="46" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="66" y1="54" x2="110" y2="54" stroke="#176331" strokeWidth="0.7"  opacity="0.5" />
      <line x1="66" y1="60" x2="132" y2="60" stroke="#176331" strokeWidth="0.7"  opacity="0.5" />
      <line x1="66" y1="68" x2="102" y2="68" stroke="#176331" strokeWidth="0.7"  opacity="0.45" />

      {/* Right content column -- copy traces + image placeholder */}
      <line x1="148" y1="32" x2="214" y2="32" stroke="#176331" strokeWidth="1"    opacity="0.8" />
      <line x1="148" y1="40" x2="214" y2="40" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="148" y1="46" x2="194" y2="46" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <rect
        x="148" y="53" width="66" height="20" rx="2"
        stroke="#176331" strokeWidth="0.8" opacity="0.5"
      />

      {/* -- Nodes -- */}
      {/* Corner frame nodes -- always brand lime */}
      <circle cx="60"  cy="8"  r="3" fill="#8abe53" />
      <circle cx="220" cy="8"  r="3" fill="#8abe53" />
      <circle cx="60"  cy="78" r="3" fill="#8abe53" />
      <circle cx="220" cy="78" r="3" fill="#8abe53" />

      {/* Chrome junction nodes */}
      <circle cx="60"  cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="220" cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="140" cy="22" r="1.8" fill="#8abe53" opacity="0.7"  />

      {/* Mid-frame trace connection nodes */}
      <circle cx="60"  cy="40" r="2" fill="#8abe53" opacity="0.9" />
      <circle cx="220" cy="40" r="2" fill="#8abe53" opacity="0.9" />

      {/* -- Hover highlight layer -- */}
      {/* Parent card must have className="group ...". */}
      {/* Opacity-only transitions: compositor-only, zero repaint cost. */}
      <g className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        {/* Top and bottom edge glow traces */}
        <line x1="60" y1="8"  x2="220" y2="8"  stroke="#8abe53" strokeWidth="0.8" opacity="0.55" />
        <line x1="60" y1="78" x2="220" y2="78" stroke="#8abe53" strokeWidth="0.8" opacity="0.45" />
        {/* Corner node halos */}
        <circle cx="60"  cy="8" r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="220" cy="8" r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        {/* Center column node halo */}
        <circle cx="140" cy="22" r="4"   stroke="#8abe53" strokeWidth="0.8"  fill="none" opacity="0.6"  />
        {/* Mid-side node halos */}
        <circle cx="60"  cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        <circle cx="220" cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
      </g>
    </svg>
  );
}

// -- Mobile App Development --
// Traces route from both edges to a phone-shaped frame (corner brackets).
// Interior shows screen content traces, status bar, speaker slot, home bar.
export function MobileCircuit() {
  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      {/* -- Left routing traces -- entering from left, jogging to phone frame at x=106 */}
      <polyline
        points="0,22 40,22 40,14 106,14"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="0" y1="43" x2="106" y2="43" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="0,64 40,64 40,70 106,70"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="22" r="2" fill="#176331" />
      <circle cx="40" cy="64" r="2" fill="#176331" />

      {/* -- Right routing traces -- exiting from phone frame at x=174 to right edge */}
      <polyline
        points="174,14 240,14 240,22 280,22"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="174" y1="43" x2="280" y2="43" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="174,70 240,70 240,64 280,64"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="240" cy="22" r="2" fill="#176331" />
      <circle cx="240" cy="64" r="2" fill="#176331" />

      {/* -- Phone outline -- corner brackets in brand lime */}
      {/* Top-left */}
      <path d="M 120 8 L 106 8 L 106 22"  stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Top-right */}
      <path d="M 160 8 L 174 8 L 174 22"  stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Bottom-left */}
      <path d="M 106 64 L 106 78 L 120 78" stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Bottom-right */}
      <path d="M 160 78 L 174 78 L 174 64" stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Phone body outline -- low opacity silhouette makes phone shape instantly readable */}
      <rect x="106" y="8" width="68" height="70" rx="7"
        stroke="#8abe53" strokeWidth="0.8" fill="none" opacity="0.4" />

      {/* Phone side edges */}
      <line x1="106" y1="22" x2="106" y2="64" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="174" y1="22" x2="174" y2="64" stroke="#176331" strokeWidth="0.75" opacity="0.6" />

      {/* Status bar divider */}
      <line x1="106" y1="22" x2="174" y2="22" stroke="#8abe53" strokeWidth="0.75" opacity="0.65" />

      {/* Camera dot + speaker slot */}
      <circle cx="140" cy="12" r="1.5" stroke="#8abe53" strokeWidth="0.8" fill="none" opacity="0.7" />
      <line x1="130" y1="14" x2="150" y2="14" stroke="#176331" strokeWidth="1" strokeLinecap="round" opacity="0.55" />

      {/* Screen content traces */}
      <line x1="112" y1="29" x2="168" y2="29" stroke="#176331" strokeWidth="1"    opacity="0.75" />
      <line x1="112" y1="36" x2="155" y2="36" stroke="#176331" strokeWidth="0.75" opacity="0.6"  />
      <line x1="112" y1="43" x2="168" y2="43" stroke="#176331" strokeWidth="0.75" opacity="0.55" />
      <line x1="112" y1="50" x2="148" y2="50" stroke="#176331" strokeWidth="0.7"  opacity="0.45" />
      <line x1="112" y1="57" x2="168" y2="57" stroke="#176331" strokeWidth="0.7"  opacity="0.4" />

      {/* Home bar */}
      <line x1="126" y1="72" x2="154" y2="72" stroke="#176331" strokeWidth="2" strokeLinecap="round" opacity="0.55" />

      {/* -- Nodes -- */}
      {/* Corner frame nodes */}
      <circle cx="106" cy="8"  r="3" fill="#8abe53" />
      <circle cx="174" cy="8"  r="3" fill="#8abe53" />
      <circle cx="106" cy="78" r="3" fill="#8abe53" />
      <circle cx="174" cy="78" r="3" fill="#8abe53" />

      {/* Status bar junction nodes */}
      <circle cx="106" cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="174" cy="22" r="1.8" fill="#8abe53" opacity="0.85" />

      {/* Mid-side attach nodes */}
      <circle cx="106" cy="43" r="2" fill="#8abe53" opacity="0.9" />
      <circle cx="174" cy="43" r="2" fill="#8abe53" opacity="0.9" />

      {/* -- Hover highlight layer -- */}
      <g className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <line x1="106" y1="8"  x2="174" y2="8"  stroke="#8abe53" strokeWidth="0.8" opacity="0.55" />
        <line x1="106" y1="78" x2="174" y2="78" stroke="#8abe53" strokeWidth="0.8" opacity="0.45" />
        <circle cx="106" cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="174" cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="106" cy="43" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        <circle cx="174" cy="43" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
      </g>
    </svg>
  );
}

// -- UI/UX Design --
// Same outer frame as WebCircuit. Interior shows wireframe layout objects and an active
// pen-tool path with Bezier anchor nodes and control handles.
export function DesignCircuit() {
  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      {/* -- Left routing traces -- same entry points as WebCircuit */}
      <polyline
        points="0,22 30,22 30,14 60,14"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="0" y1="40" x2="60" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="0,58 30,58 30,66 60,66"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="22" r="2" fill="#176331" />
      <circle cx="30" cy="58" r="2" fill="#176331" />

      {/* -- Right routing traces -- */}
      <polyline
        points="220,14 250,14 250,22 280,22"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="220" y1="40" x2="280" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="220,66 250,66 250,58 280,58"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="250" cy="22" r="2" fill="#176331" />
      <circle cx="250" cy="58" r="2" fill="#176331" />

      {/* -- Artboard frame -- corner brackets in brand lime */}
      <path d="M 74 8 L 60 8 L 60 22"    stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 8 L 220 8 L 220 22"  stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 60 66 L 60 78 L 74 78"   stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 78 L 220 78 L 220 66" stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Frame side edges */}
      <line x1="60"  y1="22" x2="60"  y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="220" y1="22" x2="220" y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />

      {/* Top design-tool bar */}
      <line x1="60" y1="22" x2="220" y2="22" stroke="#8abe53" strokeWidth="0.75" opacity="0.65" />

      {/* Ruler ticks along top bar */}
      <line x1="80"  y1="22" x2="80"  y2="26" stroke="#176331" strokeWidth="0.7" opacity="0.5"  />
      <line x1="100" y1="22" x2="100" y2="26" stroke="#176331" strokeWidth="0.7" opacity="0.5"  />
      <line x1="120" y1="22" x2="120" y2="26" stroke="#176331" strokeWidth="0.7" opacity="0.5"  />
      <line x1="140" y1="22" x2="140" y2="28" stroke="#176331" strokeWidth="0.7" opacity="0.55" />
      <line x1="160" y1="22" x2="160" y2="26" stroke="#176331" strokeWidth="0.7" opacity="0.5"  />
      <line x1="180" y1="22" x2="180" y2="26" stroke="#176331" strokeWidth="0.7" opacity="0.5"  />
      <line x1="200" y1="22" x2="200" y2="26" stroke="#176331" strokeWidth="0.7" opacity="0.5"  />

      {/* Wireframe layout objects */}
      {/* Header block */}
      <rect x="64"  y="28" width="152" height="10" rx="0" stroke="#176331" strokeWidth="0.7" opacity="0.4" />
      {/* Left content area */}
      <rect x="64"  y="42" width="92"  height="30" rx="0" stroke="#176331" strokeWidth="0.7" opacity="0.4"  />
      {/* Right sidebar */}
      <rect x="161" y="42" width="55"  height="30" rx="0" stroke="#176331" strokeWidth="0.7" opacity="0.4"  />

      {/* -- Pen tool path -- the active design element crossing the artboard */}
      <polyline
        points="70,72 108,40 150,55 196,26"
        stroke="#8abe53"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />

      {/* Bezier control handles from the selected anchor node at (150,55) */}
      <line x1="150" y1="55" x2="130" y2="47" stroke="#8abe53" strokeWidth="0.7" opacity="0.65" />
      <line x1="150" y1="55" x2="170" y2="63" stroke="#8abe53" strokeWidth="0.7" opacity="0.65" />
      <circle cx="130" cy="47" r="1.5" stroke="#8abe53" strokeWidth="0.8" fill="none" opacity="0.75" />
      <circle cx="170" cy="63" r="1.5" stroke="#8abe53" strokeWidth="0.8" fill="none" opacity="0.75" />

      {/* Pen anchor nodes -- open circles */}
      <circle cx="70"  cy="72" r="3" stroke="#8abe53" strokeWidth="1" fill="none" opacity="0.9" />
      <circle cx="108" cy="40" r="3" stroke="#8abe53" strokeWidth="1" fill="none" opacity="0.9" />
      <circle cx="196" cy="26" r="3" stroke="#8abe53" strokeWidth="1" fill="none" opacity="0.9" />
      {/* Selected anchor node -- filled */}
      <circle cx="150" cy="55" r="3" fill="#8abe53" opacity="0.95" />

      {/* -- Nodes -- */}
      {/* Corner frame nodes */}
      <circle cx="60"  cy="8"  r="3" fill="#8abe53" />
      <circle cx="220" cy="8"  r="3" fill="#8abe53" />
      <circle cx="60"  cy="78" r="3" fill="#8abe53" />
      <circle cx="220" cy="78" r="3" fill="#8abe53" />

      {/* Bar junction nodes */}
      <circle cx="60"  cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="220" cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="140" cy="22" r="1.8" fill="#8abe53" opacity="0.7"  />

      {/* Mid-frame attach nodes */}
      <circle cx="60"  cy="40" r="2" fill="#8abe53" opacity="0.9" />
      <circle cx="220" cy="40" r="2" fill="#8abe53" opacity="0.9" />

      {/* -- Hover highlight layer -- */}
      <g className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <line x1="60" y1="8"  x2="220" y2="8"  stroke="#8abe53" strokeWidth="0.8" opacity="0.55" />
        <line x1="60" y1="78" x2="220" y2="78" stroke="#8abe53" strokeWidth="0.8" opacity="0.45" />
        <circle cx="60"  cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="220" cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="140" cy="22" r="4"   stroke="#8abe53" strokeWidth="0.8"  fill="none" opacity="0.6"  />
        <circle cx="60"  cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        <circle cx="220" cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        {/* Selected pen node halo */}
        <circle cx="150" cy="55" r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
      </g>
    </svg>
  );
}

// -- Cloud & DevOps Solutions --
// Same outer frame. Interior shows a cloud outline (stroke only) above a hub-and-spoke
// node network suggesting a distributed/cloud service mesh.
export function CloudCircuit() {
  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      {/* -- Left routing traces -- same entry points as WebCircuit */}
      <polyline
        points="0,22 30,22 30,14 60,14"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="0" y1="40" x2="60" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="0,58 30,58 30,66 60,66"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="22" r="2" fill="#176331" />
      <circle cx="30" cy="58" r="2" fill="#176331" />

      {/* -- Right routing traces -- */}
      <polyline
        points="220,14 250,14 250,22 280,22"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="220" y1="40" x2="280" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="220,66 250,66 250,58 280,58"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="250" cy="22" r="2" fill="#176331" />
      <circle cx="250" cy="58" r="2" fill="#176331" />

      {/* -- Outer frame -- corner brackets in brand lime */}
      <path d="M 74 8 L 60 8 L 60 22"    stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 8 L 220 8 L 220 22"  stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 60 66 L 60 78 L 74 78"   stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 78 L 220 78 L 220 66" stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Frame side edges */}
      <line x1="60"  y1="22" x2="60"  y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="220" y1="22" x2="220" y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />

      {/* Top bar */}
      <line x1="60" y1="22" x2="220" y2="22" stroke="#8abe53" strokeWidth="0.75" opacity="0.65" />

      {/* -- Cloud shape outline -- stroke only, no fill */}
      <path
        d="M 90,58 Q 88,44 98,40 Q 96,22 115,24 Q 122,12 140,14 Q 158,12 165,24 Q 184,20 186,38 Q 196,40 194,58 Z"
        stroke="#176331"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.75"
      />

      {/* Cloud outline junction nodes at curve inflection points */}
      <circle cx="98"  cy="40" r="1.5" fill="#8abe53" opacity="0.7" />
      <circle cx="115" cy="24" r="1.5" fill="#8abe53" opacity="0.7" />
      <circle cx="165" cy="24" r="1.5" fill="#8abe53" opacity="0.7" />
      <circle cx="186" cy="38" r="1.5" fill="#8abe53" opacity="0.7" />

      {/* -- Hub-and-spoke node network below cloud -- */}
      {/* Vertical stem connecting cloud bottom to hub */}
      <line x1="140" y1="58" x2="140" y2="65" stroke="#8abe53" strokeWidth="1" opacity="0.85" />

      {/* Spoke traces from hub to leaf service nodes */}
      <line x1="140" y1="65" x2="100" y2="74" stroke="#176331" strokeWidth="0.8" opacity="0.7" />
      <line x1="140" y1="65" x2="122" y2="71" stroke="#176331" strokeWidth="0.8" opacity="0.7" />
      <line x1="140" y1="65" x2="158" y2="71" stroke="#176331" strokeWidth="0.8" opacity="0.7" />
      <line x1="140" y1="65" x2="180" y2="74" stroke="#176331" strokeWidth="0.8" opacity="0.7" />

      {/* Horizontal bus trace connecting outer leaf nodes */}
      <line x1="100" y1="74" x2="180" y2="74" stroke="#176331" strokeWidth="0.7" strokeDasharray="2 3" opacity="0.5" />

      {/* Hub node */}
      <circle cx="140" cy="65" r="3"   fill="#8abe53" />

      {/* Leaf service nodes */}
      <circle cx="100" cy="74" r="2.5" fill="#8abe53" opacity="0.9" />
      <circle cx="122" cy="71" r="2"   fill="#8abe53" opacity="0.85" />
      <circle cx="158" cy="71" r="2"   fill="#8abe53" opacity="0.85" />
      <circle cx="180" cy="74" r="2.5" fill="#8abe53" opacity="0.9" />

      {/* -- Nodes -- */}
      {/* Corner frame nodes */}
      <circle cx="60"  cy="8"  r="3" fill="#8abe53" />
      <circle cx="220" cy="8"  r="3" fill="#8abe53" />
      <circle cx="60"  cy="78" r="3" fill="#8abe53" />
      <circle cx="220" cy="78" r="3" fill="#8abe53" />

      {/* Bar junction nodes */}
      <circle cx="60"  cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="220" cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="140" cy="22" r="1.8" fill="#8abe53" opacity="0.7"  />

      {/* Mid-frame attach nodes */}
      <circle cx="60"  cy="40" r="2" fill="#8abe53" opacity="0.9" />
      <circle cx="220" cy="40" r="2" fill="#8abe53" opacity="0.9" />

      {/* -- Hover highlight layer -- */}
      <g className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <line x1="60" y1="8"  x2="220" y2="8"  stroke="#8abe53" strokeWidth="0.8" opacity="0.55" />
        <line x1="60" y1="78" x2="220" y2="78" stroke="#8abe53" strokeWidth="0.8" opacity="0.45" />
        <circle cx="60"  cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="220" cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="140" cy="22" r="4"   stroke="#8abe53" strokeWidth="0.8"  fill="none" opacity="0.6"  />
        <circle cx="60"  cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        <circle cx="220" cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        {/* Hub node halo */}
        <circle cx="140" cy="65" r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
      </g>
    </svg>
  );
}

// -- Testing and QA --
// Same outer frame and routing traces as the others. Interior is a test-run
// panel: three passing test rows, each a check mark built from circuit traces
// feeding a named test line, over a completed pass bar.
export function TestCircuit() {
  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      {/* -- Left routing traces -- same entry points as WebCircuit */}
      <polyline
        points="0,22 30,22 30,14 60,14"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="0" y1="40" x2="60" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="0,58 30,58 30,66 60,66"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="22" r="2" fill="#176331" />
      <circle cx="30" cy="58" r="2" fill="#176331" />

      {/* -- Right routing traces -- */}
      <polyline
        points="220,14 250,14 250,22 280,22"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="220" y1="40" x2="280" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="220,66 250,66 250,58 280,58"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="250" cy="22" r="2" fill="#176331" />
      <circle cx="250" cy="58" r="2" fill="#176331" />

      {/* -- Test panel frame -- corner brackets in brand lime */}
      <path d="M 74 8 L 60 8 L 60 22"     stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 8 L 220 8 L 220 22"  stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 60 66 L 60 78 L 74 78"   stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 78 L 220 78 L 220 66" stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Frame side edges */}
      <line x1="60"  y1="22" x2="60"  y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="220" y1="22" x2="220" y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />

      {/* Test runner header bar */}
      <line x1="60" y1="22" x2="220" y2="22" stroke="#8abe53" strokeWidth="0.75" opacity="0.65" />

      {/* Run label ticks in the header */}
      <line x1="68" y1="15" x2="92"  y2="15" stroke="#176331" strokeWidth="1"    opacity="0.7" />
      <line x1="98" y1="15" x2="114" y2="15" stroke="#176331" strokeWidth="0.75" opacity="0.5" />

      {/* -- Test row 1 -- check mark, test name trace, result node */}
      <polyline
        points="67,32 70.5,35.5 77,27"
        stroke="#8abe53" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
      <line x1="85" y1="32" x2="198" y2="32" stroke="#176331" strokeWidth="1" opacity="0.75" />
      <circle cx="204" cy="32" r="1.8" fill="#8abe53" opacity="0.9" />

      {/* -- Test row 2 -- */}
      <polyline
        points="67,45 70.5,48.5 77,40"
        stroke="#8abe53" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
      <line x1="85" y1="45" x2="180" y2="45" stroke="#176331" strokeWidth="0.85" opacity="0.6" />
      <circle cx="186" cy="45" r="1.8" fill="#8abe53" opacity="0.8" />

      {/* -- Test row 3 -- */}
      <polyline
        points="67,58 70.5,61.5 77,53"
        stroke="#8abe53" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
      <line x1="85" y1="58" x2="192" y2="58" stroke="#176331" strokeWidth="0.8" opacity="0.5" />
      <circle cx="198" cy="58" r="1.8" fill="#8abe53" opacity="0.7" />

      {/* -- Pass bar -- outline plus a full lime fill: the whole suite is green */}
      <rect x="67" y="68" width="146" height="5" rx="2.5" fill="#8abe53" opacity="0.4" />
      <rect
        x="67" y="68" width="146" height="5" rx="2.5"
        stroke="#176331" strokeWidth="0.7" opacity="0.5"
      />

      {/* -- Nodes -- */}
      {/* Corner frame nodes */}
      <circle cx="60"  cy="8"  r="3" fill="#8abe53" />
      <circle cx="220" cy="8"  r="3" fill="#8abe53" />
      <circle cx="60"  cy="78" r="3" fill="#8abe53" />
      <circle cx="220" cy="78" r="3" fill="#8abe53" />

      {/* Header junction nodes */}
      <circle cx="60"  cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="220" cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="140" cy="22" r="1.8" fill="#8abe53" opacity="0.7"  />

      {/* Mid-frame attach nodes */}
      <circle cx="60"  cy="40" r="2" fill="#8abe53" opacity="0.9" />
      <circle cx="220" cy="40" r="2" fill="#8abe53" opacity="0.9" />

      {/* -- Hover highlight layer -- */}
      <g className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <line x1="60" y1="8"  x2="220" y2="8"  stroke="#8abe53" strokeWidth="0.8" opacity="0.55" />
        <line x1="60" y1="78" x2="220" y2="78" stroke="#8abe53" strokeWidth="0.8" opacity="0.45" />
        <circle cx="60"  cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="220" cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="140" cy="22" r="4"   stroke="#8abe53" strokeWidth="0.8"  fill="none" opacity="0.6"  />
        <circle cx="60"  cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        <circle cx="220" cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        {/* Result node halos */}
        <circle cx="204" cy="32" r="4" stroke="#8abe53" strokeWidth="0.6" fill="none" opacity="0.55" />
        <circle cx="186" cy="45" r="4" stroke="#8abe53" strokeWidth="0.6" fill="none" opacity="0.45" />
        <circle cx="198" cy="58" r="4" stroke="#8abe53" strokeWidth="0.6" fill="none" opacity="0.4"  />
      </g>
    </svg>
  );
}

// -- Security reviews --
// Same outer frame and routing traces as the others. Interior is a shield
// drawn as a circuit trace, with side traces feeding into it and a padlock
// node at the centre.
export function SecurityCircuit() {
  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      {/* -- Left routing traces -- same entry points as WebCircuit */}
      <polyline
        points="0,22 30,22 30,14 60,14"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="0" y1="40" x2="60" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="0,58 30,58 30,66 60,66"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="22" r="2" fill="#176331" />
      <circle cx="30" cy="58" r="2" fill="#176331" />

      {/* -- Right routing traces -- */}
      <polyline
        points="220,14 250,14 250,22 280,22"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="220" y1="40" x2="280" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="220,66 250,66 250,58 280,58"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="250" cy="22" r="2" fill="#176331" />
      <circle cx="250" cy="58" r="2" fill="#176331" />

      {/* -- Outer frame -- corner brackets in brand lime */}
      <path d="M 74 8 L 60 8 L 60 22"     stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 8 L 220 8 L 220 22"  stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 60 66 L 60 78 L 74 78"   stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 78 L 220 78 L 220 66" stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Frame side edges */}
      <line x1="60"  y1="22" x2="60"  y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="220" y1="22" x2="220" y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />

      {/* Top bar */}
      <line x1="60" y1="22" x2="220" y2="22" stroke="#8abe53" strokeWidth="0.75" opacity="0.65" />

      {/* -- Traces feeding the shield from both sides -- */}
      <polyline points="66,32 94,32 102,40" stroke="#176331" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      <line x1="66" y1="48" x2="104" y2="48" stroke="#176331" strokeWidth="0.75" opacity="0.5" />
      <polyline points="66,62 94,62 104,56" stroke="#176331" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <polyline points="214,32 186,32 178,40" stroke="#176331" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      <line x1="214" y1="48" x2="176" y2="48" stroke="#176331" strokeWidth="0.75" opacity="0.5" />
      <polyline points="214,62 186,62 176,56" stroke="#176331" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <circle cx="94" cy="32" r="1.5" fill="#8abe53" opacity="0.6" />
      <circle cx="186" cy="32" r="1.5" fill="#8abe53" opacity="0.6" />

      {/* -- Shield outline -- stroke only, no fill */}
      <path
        d="M 140,24 L 112,32 L 112,47 Q 112,61 140,74 Q 168,61 168,47 L 168,32 Z"
        stroke="#176331"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.75"
      />

      {/* Inner shield rule, echoing the trace inside the outline */}
      <path
        d="M 140,29 L 117,35.5 L 117,46.5 Q 117,58 140,68.5"
        stroke="#8abe53"
        strokeWidth="0.7"
        strokeLinejoin="round"
        opacity="0.5"
      />

      {/* -- Padlock at the centre -- */}
      {/* Shackle */}
      <path
        d="M 135.5,46 L 135.5,41.5 Q 135.5,37 140,37 Q 144.5,37 144.5,41.5 L 144.5,46"
        stroke="#8abe53"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Body */}
      <rect
        x="132" y="46" width="16" height="12" rx="2"
        stroke="#176331" strokeWidth="1" opacity="0.85"
      />
      {/* Keyhole */}
      <circle cx="140" cy="50.5" r="1.4" fill="#8abe53" />
      <line x1="140" y1="51.5" x2="140" y2="54.5" stroke="#8abe53" strokeWidth="1" strokeLinecap="round" />

      {/* -- Nodes -- */}
      {/* Shield vertices */}
      <circle cx="140" cy="24" r="2.5" fill="#8abe53" />
      <circle cx="112" cy="32" r="2"   fill="#8abe53" opacity="0.9" />
      <circle cx="168" cy="32" r="2"   fill="#8abe53" opacity="0.9" />
      <circle cx="140" cy="74" r="2.5" fill="#8abe53" />

      {/* Corner frame nodes */}
      <circle cx="60"  cy="8"  r="3" fill="#8abe53" />
      <circle cx="220" cy="8"  r="3" fill="#8abe53" />
      <circle cx="60"  cy="78" r="3" fill="#8abe53" />
      <circle cx="220" cy="78" r="3" fill="#8abe53" />

      {/* Bar junction nodes */}
      <circle cx="60"  cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="220" cy="22" r="1.8" fill="#8abe53" opacity="0.85" />
      <circle cx="140" cy="22" r="1.8" fill="#8abe53" opacity="0.7"  />

      {/* Mid-frame attach nodes */}
      <circle cx="60"  cy="40" r="2" fill="#8abe53" opacity="0.9" />
      <circle cx="220" cy="40" r="2" fill="#8abe53" opacity="0.9" />

      {/* -- Hover highlight layer -- */}
      <g className="opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <line x1="60" y1="8"  x2="220" y2="8"  stroke="#8abe53" strokeWidth="0.8" opacity="0.55" />
        <line x1="60" y1="78" x2="220" y2="78" stroke="#8abe53" strokeWidth="0.8" opacity="0.45" />
        <circle cx="60"  cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="220" cy="8"  r="5.5" stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="140" cy="22" r="4"   stroke="#8abe53" strokeWidth="0.8"  fill="none" opacity="0.6"  />
        <circle cx="60"  cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        <circle cx="220" cy="40" r="4"   stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.5"  />
        {/* Shield apex and padlock halos */}
        <circle cx="140" cy="24" r="5"   stroke="#8abe53" strokeWidth="0.75" fill="none" opacity="0.55" />
        <circle cx="140" cy="50" r="15"  stroke="#8abe53" strokeWidth="0.6"  fill="none" opacity="0.4"  />
      </g>
    </svg>
  );
}

// -- AI and automation --
// Several uneven inputs converge on one processing node and leave as a single
// clean output. Same frame, trace weights and palette as the others.
export function AutomationCircuit() {
  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      {/* -- Left routing traces -- */}
      <polyline
        points="0,22 30,22 30,14 60,14"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="0" y1="40" x2="60" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="0,58 30,58 30,66 60,66"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="22" r="2" fill="#176331" />
      <circle cx="30" cy="58" r="2" fill="#176331" />

      {/* -- Right routing traces -- */}
      <polyline
        points="220,14 250,14 250,22 280,22"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="220" y1="40" x2="280" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="220,66 250,66 250,58 280,58"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="250" cy="22" r="2" fill="#176331" />
      <circle cx="250" cy="58" r="2" fill="#176331" />

      {/* -- Outer frame -- corner brackets in brand lime */}
      <path d="M 74 8 L 60 8 L 60 22"      stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 8 L 220 8 L 220 22"   stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 60 66 L 60 78 L 74 78"    stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 78 L 220 78 L 220 66" stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="60"  y1="22" x2="60"  y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="220" y1="22" x2="220" y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="60" y1="22" x2="220" y2="22" stroke="#8abe53" strokeWidth="0.75" opacity="0.65" />

      {/* -- Three uneven inputs, converging on the node -- */}
      <polyline points="66,30 104,30 118,38" stroke="#176331" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      <line x1="66" y1="44" x2="118" y2="44" stroke="#176331" strokeWidth="0.75" opacity="0.5" />
      <polyline points="66,58 104,58 118,50" stroke="#176331" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <circle cx="104" cy="30" r="1.5" fill="#8abe53" opacity="0.6" />
      <circle cx="104" cy="58" r="1.5" fill="#8abe53" opacity="0.6" />

      {/* -- The node that does the work -- */}
      <polygon
        points="140,28 154,36 154,52 140,60 126,52 126,36"
        stroke="#176331"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <polygon
        points="140,33.5 149,38.5 149,49.5 140,54.5 131,49.5 131,38.5"
        stroke="#8abe53"
        strokeWidth="0.7"
        strokeLinejoin="round"
        opacity="0.5"
      />
      <circle cx="140" cy="44" r="2.5" fill="#8abe53" opacity="0.85" />

      {/* -- One clean output -- */}
      <line x1="156" y1="44" x2="204" y2="44" stroke="#176331" strokeWidth="1" strokeLinecap="round" />
      <circle cx="204" cy="44" r="2.5" fill="#176331" />
      <line x1="196" y1="32" x2="214" y2="32" stroke="#176331" strokeWidth="0.7" strokeLinecap="round" opacity="0.3" />
      <line x1="196" y1="56" x2="214" y2="56" stroke="#176331" strokeWidth="0.7" strokeLinecap="round" opacity="0.3" />

      {/* -- Lime halos, matching the other graphics -- */}
      <g>
        <circle cx="140" cy="44" r="6"   stroke="#8abe53" strokeWidth="0.8" fill="none" opacity="0.55" />
        <circle cx="204" cy="44" r="5.5" stroke="#8abe53" strokeWidth="0.6" fill="none" opacity="0.5"  />
      </g>
    </svg>
  );
}

// -- Website and tech care --
// A cycle dial on the left, feeding a monitoring pulse on the right: the work
// goes round on a schedule, and something is always watching.
export function CareCircuit() {
  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      {/* -- Left routing traces -- */}
      <polyline
        points="0,22 30,22 30,14 60,14"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="0" y1="40" x2="60" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="0,58 30,58 30,66 60,66"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="30" cy="22" r="2" fill="#176331" />
      <circle cx="30" cy="58" r="2" fill="#176331" />

      {/* -- Right routing traces -- */}
      <polyline
        points="220,14 250,14 250,22 280,22"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="220" y1="40" x2="280" y2="40" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" />
      <polyline
        points="220,66 250,66 250,58 280,58"
        stroke="#176331"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="250" cy="22" r="2" fill="#176331" />
      <circle cx="250" cy="58" r="2" fill="#176331" />

      {/* -- Outer frame -- corner brackets in brand lime */}
      <path d="M 74 8 L 60 8 L 60 22"      stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 8 L 220 8 L 220 22"   stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 60 66 L 60 78 L 74 78"    stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 206 78 L 220 78 L 220 66" stroke="#8abe53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="60"  y1="22" x2="60"  y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="220" y1="22" x2="220" y2="66" stroke="#176331" strokeWidth="0.75" opacity="0.6" />
      <line x1="60" y1="22" x2="220" y2="22" stroke="#8abe53" strokeWidth="0.75" opacity="0.65" />

      {/* -- Traces into the cycle dial -- */}
      <polyline points="66,30 76,30 84,36" stroke="#176331" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      <line x1="66" y1="44" x2="84" y2="44" stroke="#176331" strokeWidth="0.75" opacity="0.5" />
      <polyline points="66,58 76,58 84,52" stroke="#176331" strokeWidth="0.75" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />

      {/* -- The cycle: updates, backups and checks going round -- */}
      <circle cx="103" cy="44" r="17" stroke="#176331" strokeWidth="1" fill="none" opacity="0.7" />
      <circle cx="103" cy="44" r="11" stroke="#8abe53" strokeWidth="0.7" fill="none" opacity="0.5" />
      <circle cx="103" cy="27" r="2.4" fill="#176331" />
      <circle cx="120" cy="44" r="2.4" fill="#8abe53" />
      <circle cx="103" cy="61" r="2.4" fill="#176331" />
      <circle cx="86"  cy="44" r="2.4" fill="#176331" />

      {/* -- Into the monitoring pulse -- */}
      <line x1="122" y1="44" x2="136" y2="44" stroke="#176331" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
      <polyline
        points="136,44 150,44 156,33 164,55 170,44 186,44 192,38 197,44 214,44"
        stroke="#176331"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="214" cy="44" r="2" fill="#176331" />

      {/* -- Lime halos, matching the other graphics -- */}
      <g>
        <circle cx="103" cy="44" r="21" stroke="#8abe53" strokeWidth="0.6" fill="none" opacity="0.4"  />
        <circle cx="164" cy="55" r="4"  stroke="#8abe53" strokeWidth="0.7" fill="none" opacity="0.55" />
      </g>
    </svg>
  );
}

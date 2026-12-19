import type { ReactNode } from "react";

// Palette and type, read from the site's own tokens so the diagrams sit in the
// page rather than on top of it.
const C = {
  ink: "#18160f",
  muted: "#6c695f",
  faint: "#807d72",
  line: "#e3e0d6",
  paper: "#f6f5f1",
  paper2: "#efece4",
  accent: "#c24d2c",
  connector: "#cbc6b8",
};

const SANS = "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif";
const MONO = "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace";

function Figure({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="mt-10">
      <div className="mx-auto max-w-[30rem] rounded-md border border-line bg-paper-2/40 px-4 py-6 sm:px-6">
        {children}
      </div>
      <figcaption className="mx-auto mt-3 max-w-[30rem] text-center text-[0.8rem] leading-relaxed text-faint">
        {caption}
      </figcaption>
    </figure>
  );
}

function Arrow({ x, y1, y2, accent = false }: { x: number; y1: number; y2: number; accent?: boolean }) {
  const stroke = accent ? C.accent : C.connector;
  return (
    <g>
      <line x1={x} y1={y1} x2={x} y2={y2 - 5} stroke={stroke} strokeWidth="1" />
      <path d={`M${x - 4} ${y2 - 6} L${x} ${y2} L${x + 4} ${y2 - 6}`} fill="none" stroke={stroke} strokeWidth="1" />
    </g>
  );
}

/* ─────────────────────────────── 1. the five stages ─────────────────────── */

export function StagesFigure() {
  const stages: [string, string][] = [
    ["What's due", "the deadline, the form, what the client still owes"],
    ["Inputs", "sales, purchases, bank lines, the portal's 2B"],
    ["Prepared", "ledger, reconciliation, the computation, the checks"],
    ["Sign", "a partner reads the package and decides"],
    ["Filed and kept", "the pack builds itself and the period locks"],
  ];
  const y = [44, 108, 172, 236, 316];
  const rail = 72;

  return (
    <Figure caption="The five stages, one rail. The filing is prepared before a person sees it, and it does not move past the sign stage without one.">
      <svg viewBox="0 0 480 352" width="100%" role="img" aria-label="Five stages: what's due, inputs, prepared, sign, filed and kept, with a human gate at sign">
        <line x1={rail} y1={y[0]} x2={rail} y2={y[4]} stroke={C.line} strokeWidth="1" />
        <line x1={rail} y1={y[3]} x2={rail} y2={y[4]} stroke={C.accent} strokeWidth="1" opacity="0.35" />

        {stages.map(([title, note], i) => {
          const cy = y[i];
          const isSign = i === 3;
          return (
            <g key={title}>
              <text x={rail - 18} y={cy + 4} textAnchor="end" fontFamily={MONO} fontSize="10" fill={C.faint}>
                {String(i + 1).padStart(2, "0")}
              </text>
              {isSign ? (
                <>
                  <circle cx={rail} cy={cy} r="8" fill={C.paper} stroke={C.accent} strokeWidth="1.25" />
                  <circle cx={rail} cy={cy} r="2.5" fill={C.accent} />
                </>
              ) : (
                <circle cx={rail} cy={cy} r={i === 4 ? 3 : 4} fill={i === 4 ? C.paper : C.ink} stroke={i === 4 ? C.ink : "none"} strokeWidth="1" />
              )}
              <text x={rail + 22} y={cy + 5} fontFamily={SANS} fontSize="15" fill={C.ink} fontWeight={500}>
                {title}
              </text>
              <text x={rail + 22} y={cy + 24} fontFamily={SANS} fontSize="12" fill={C.muted}>
                {note}
              </text>
              {isSign && (
                <text x={rail + 22} y={cy + 40} fontFamily={MONO} fontSize="9.5" fill={C.accent} letterSpacing="0.08em">
                  THE ONLY WAY PAST THIS POINT
                </text>
              )}
            </g>
          );
        })}

        {/* the gate: a break in the rail between sign and filed */}
        <line x1={rail - 9} y1={296} x2={rail + 9} y2={296} stroke={C.accent} strokeWidth="1.5" />
        <text x={rail + 22} y={300} fontFamily={MONO} fontSize="9" fill={C.faint} letterSpacing="0.12em">
          GATE
        </text>
      </svg>
    </Figure>
  );
}

/* ─────────────────────────────── 2. the data path ───────────────────────── */

function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  accent = false,
  mono,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  accent?: boolean;
  mono?: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        fill={C.paper}
        stroke={accent ? C.accent : C.line}
        strokeWidth={accent ? 1.25 : 1}
      />
      {mono && (
        <text x={x + 14} y={y + 15} fontFamily={MONO} fontSize="8.5" fill={accent ? C.accent : C.faint} letterSpacing="0.1em">
          {mono}
        </text>
      )}
      <text x={x + 14} y={y + (mono ? 33 : 24)} fontFamily={SANS} fontSize="14.5" fill={C.ink} fontWeight={500}>
        {title}
      </text>
      {sub && (
        <text x={x + 14} y={y + (mono ? 49 : 42)} fontFamily={SANS} fontSize="11.5" fill={C.muted}>
          {sub}
        </text>
      )}
    </g>
  );
}

export function DataPathFigure() {
  return (
    <Figure caption="A month's path through the system. The reconciliation takes the lower of the two sides, not the more convenient one.">
      <svg viewBox="0 0 480 706" width="100%" role="img" aria-label="Data path: roster and registers into the importer, double-entry posting, two-pass 2B reconciliation with eligible credit as the minimum of books and portal, the GSTR-3B, the gate, the pack">
        <Box x={40} y={20} w={190} h={58} title="Roster" sub="one row per client, CSV" mono="INPUT" />
        <Box x={250} y={20} w={190} h={58} title="Registers" sub="sales, purchases, bank, 2B" mono="INPUT" />

        {/* merge the two inputs */}
        <path d="M135 78 L135 100 L345 100 L345 78" fill="none" stroke={C.connector} strokeWidth="1" />
        <line x1={240} y1={100} x2={240} y2={124} stroke={C.connector} strokeWidth="1" />
        <path d="M236 119 L240 125 L244 119" fill="none" stroke={C.connector} strokeWidth="1" />

        <Box x={40} y={125} w={400} h={62} title="Importer" sub="headers matched by meaning, bad rows reported by number" mono="STEP 01" />
        <Arrow x={240} y1={187} y2={211} />
        <Box x={40} y={211} w={400} h={62} title="Double-entry posting" sub="debits equal credits, or the posting raises" mono="STEP 02" />
        <Arrow x={240} y1={273} y2={297} />

        {/* reconciliation panel */}
        <rect x={40} y={297} width={400} height={172} rx="6" fill={C.paper2} stroke={C.line} strokeWidth="1" />
        <text x={54} y={316} fontFamily={MONO} fontSize="8.5" fill={C.faint} letterSpacing="0.1em">
          STEP 03 · TWO PASSES
        </text>
        <text x={54} y={336} fontFamily={SANS} fontSize="14.5" fill={C.ink} fontWeight={500}>
          Reconciliation against the 2B
        </text>

        <rect x={58} y={350} width={166} height={42} rx="5" fill={C.paper} stroke={C.line} strokeWidth="1" />
        <text x={70} y={367} fontFamily={SANS} fontSize="12" fill={C.ink}>
          Books
        </text>
        <text x={70} y={382} fontFamily={SANS} fontSize="10.5" fill={C.muted}>
          purchase register
        </text>

        <rect x={256} y={350} width={166} height={42} rx="5" fill={C.paper} stroke={C.line} strokeWidth="1" />
        <text x={268} y={367} fontFamily={SANS} fontSize="12" fill={C.ink}>
          GSTR-2B
        </text>
        <text x={268} y={382} fontFamily={SANS} fontSize="10.5" fill={C.muted}>
          what the portal says
        </text>

        <path d="M141 392 L141 406 L240 406 L240 414" fill="none" stroke={C.connector} strokeWidth="1" />
        <path d="M339 392 L339 406 L240 406" fill="none" stroke={C.connector} strokeWidth="1" />
        <path d="M236 409 L240 415 L244 409" fill="none" stroke={C.connector} strokeWidth="1" />

        <rect x={96} y={415} width={288} height={38} rx="5" fill={C.paper} stroke={C.accent} strokeWidth="1.1" />
        <text x={240} y={439} textAnchor="middle" fontFamily={MONO} fontSize="11" fill={C.accent} letterSpacing="0.02em">
          eligible credit = min(books, portal)
        </text>

        <Arrow x={240} y1={469} y2={493} />
        <Box x={40} y={493} w={400} h={62} title="GSTR-3B" sub="output tax minus ITC claimed" mono="STEP 04" />
        <Arrow x={240} y1={555} y2={579} accent />
        <Box x={40} y={579} w={400} h={58} title="Gate" sub="a partner's session approves" accent mono="STEP 05" />
        <Arrow x={240} y1={637} y2={651} />
        <Box x={40} y={651} w={400} h={48} title="Pack" sub="workings, register, summary" mono="OUTPUT" />
      </svg>
    </Figure>
  );
}

/* ─────────────────────────── 3. the orchestration contract ──────────────── */

export function OrchestrationFigure() {
  return (
    <Figure caption="The contract around every action: a plan first, checked before it runs, and an approver that comes from the session rather than the message.">
      <svg viewBox="0 0 480 440" width="100%" role="img" aria-label="Orchestration: a request, a plan written first, the server checking it, the action running only after that, and the approver taken from the session">
        <Box x={140} y={16} w={200} h={50} title="Request" sub="in plain words" mono="IN" />
        <Arrow x={240} y1={66} y2={88} />

        <rect x={40} y={88} width={400} height={82} rx="6" fill={C.paper2} stroke={C.line} strokeWidth="1" />
        <text x={54} y={107} fontFamily={MONO} fontSize="8.5" fill={C.faint} letterSpacing="0.1em">
          PLAN, WRITTEN FIRST
        </text>
        <text x={54} y={128} fontFamily={SANS} fontSize="14.5" fill={C.ink} fontWeight={500}>
          The client, the deliverable, the steps
        </text>
        <text x={54} y={148} fontFamily={SANS} fontSize="11.5" fill={C.muted}>
          plus the documents still missing and whether the run is blocked on them
        </text>

        <Arrow x={240} y1={170} y2={192} />
        <Box x={40} y={192} w={400} h={62} title="Server check" sub="the client exists, the deliverable is supported, the plan is accepted" />
        <Arrow x={240} y1={254} y2={276} />
        <Box x={40} y={276} w={400} h={62} title="Action" sub="the tool runs only once a plan has been accepted" />
        <Arrow x={240} y1={338} y2={360} accent />

        <rect x={40} y={360} width={400} height={74} rx="6" fill={C.paper} stroke={C.accent} strokeWidth="1.25" />
        <text x={54} y={380} fontFamily={MONO} fontSize="8.5" fill={C.accent} letterSpacing="0.1em">
          GATE
        </text>
        <text x={54} y={399} fontFamily={SANS} fontSize="14.5" fill={C.ink} fontWeight={500}>
          A partner approves the filing
        </text>

        {/* approver source: session, not the message */}
        <rect x={54} y={406} width={134} height={22} rx="11" fill={C.paper2} stroke={C.accent} strokeWidth="1" />
        <path d="M64 417 L68 421 L75 412" fill="none" stroke={C.accent} strokeWidth="1.4" />
        <text x={82} y={421} fontFamily={MONO} fontSize="9.5" fill={C.accent} letterSpacing="0.06em">
          FROM SESSION
        </text>

        <rect x={198} y={406} width={152} height={22} rx="11" fill="none" stroke={C.line} strokeWidth="1" />
        <line x1={208} y1={413} x2={214} y2={421} stroke={C.faint} strokeWidth="1.2" />
        <line x1={214} y1={413} x2={208} y2={421} stroke={C.faint} strokeWidth="1.2" />
        <text x={222} y={421} fontFamily={MONO} fontSize="9.5" fill={C.faint} letterSpacing="0.06em">
          REQUEST BODY
        </text>
      </svg>
    </Figure>
  );
}

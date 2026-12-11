import { EnquireLink } from "@/components/enquire-link";

const parts = [
  { name: "Post", text: "Holds everything up. If the fence leans, start here." },
  { name: "Capping rail", text: "Sheds rain off the tops of the boards." },
  { name: "Boards", text: "The face of the fence. Single boards can split or drop." },
  { name: "Rails", text: "Run between the posts and carry the boards." },
  { name: "Gravel board", text: "Takes the damp and the knocks at ground level." },
];

/** Where each number sits on the drawing, in the order of `parts`. */
const markers = [
  [69, 178],
  [320, 60],
  [412, 166],
  [164, 214],
  [320, 341],
];

const BOARD_COUNT = 19;
const BOARD_WIDTH = 24;
const FIRST_BOARD_X = 92;
/** Boards left off the drawing so the rails behind can be seen. */
const CUTAWAY = 6;

/** An elevation drawing that gives people the words to describe a fault. */
export function FenceAnatomy() {
  return (
    <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12 lg:items-center">
      <svg
        viewBox="0 0 640 430"
        role="img"
        aria-label="Drawing of one section of fence with its five main parts numbered"
        className="w-full lg:col-span-7"
      >
        {/* Ground */}
        <rect y="352" width="640" height="78" className="fill-olive-950" />
        <path d="M0 352H640" className="stroke-olive-200/60" strokeWidth="1.5" />

        {/* Post footings */}
        {[46, 548].map((x) => (
          <g key={x}>
            <rect x={x} y="352" width="46" height="78" className="fill-olive-700" />
            <path
              d={`M${x + 12} 352V430M${x + 34} 352V430`}
              className="stroke-stone-300/60"
              strokeDasharray="5 5"
              strokeWidth="1.5"
            />
          </g>
        ))}

        {/* Rails */}
        {[104, 206, 304].map((y) => (
          <rect key={y} x="80" y={y} width="480" height="17" className="fill-timber-700" />
        ))}

        {/* Boards */}
        {Array.from({ length: BOARD_COUNT - CUTAWAY }, (_, index) => {
          const x = FIRST_BOARD_X + (index + CUTAWAY) * BOARD_WIDTH;
          return (
            <g key={x}>
              <rect
                x={x}
                y="66"
                width={BOARD_WIDTH}
                height="262"
                className={index % 3 === 1 ? "fill-timber-300" : "fill-timber-400"}
              />
              <rect x={x} y="66" width="2.5" height="262" className="fill-timber-700" />
              {[112, 214, 312].map((y) => (
                <circle key={y} cx={x + 13} cy={y} r="1.7" className="fill-olive-950" />
              ))}
            </g>
          );
        })}

        {/* Capping rail and gravel board */}
        <rect x="84" y="54" width="472" height="13" className="fill-timber-600" />
        <rect x="80" y="328" width="480" height="26" className="fill-stone-600" />
        <path d="M80 328.75H560" className="stroke-stone-300/60" strokeWidth="1.5" />

        {/* Posts */}
        {[58, 560].map((x) => (
          <g key={x}>
            <path d={`M${x} 46L${x + 11} 36L${x + 22} 46V354H${x}Z`} className="fill-stone-300" />
            <rect x={x + 16} y="46" width="6" height="308" className="fill-stone-600/35" />
          </g>
        ))}

        {markers.map(([x, y], index) => (
          <g key={index}>
            <circle cx={x} cy={y} className="fill-paper [r:27px] sm:[r:17px]" />
            <text
              x={x}
              y={y}
              dominantBaseline="central"
              textAnchor="middle"
              className="fill-ink text-[30px] font-bold sm:text-[18px]"
            >
              {index + 1}
            </text>
          </g>
        ))}
      </svg>

      <div className="lg:col-span-5">
        <h2 className="heading-xl">Know your fence</h2>
        <p className="lede mt-4 text-olive-200">
          Not sure what’s gone wrong? Tell us which part looks off and we’ll take
          it from there.
        </p>
        <ol className="mt-6">
          {parts.map((part, index) => (
            <li key={part.name} className="flex gap-5 border-t border-paper/15 py-3.5">
              <span
                aria-hidden="true"
                className="w-4 shrink-0 leading-relaxed font-bold text-timber-400"
              >
                {index + 1}
              </span>
              <p className="leading-relaxed text-olive-200">
                <strong className="font-semibold text-paper">{part.name}.</strong>{" "}
                {part.text}
              </p>
            </li>
          ))}
        </ol>
        <EnquireLink
          serviceId="fence-repairs"
          className="mt-4 inline-flex min-h-11 items-center font-semibold text-timber-400 underline decoration-timber-400/50 underline-offset-4 hover:decoration-timber-400"
        >
          Ask about a repair
        </EnquireLink>
      </div>
    </div>
  );
}

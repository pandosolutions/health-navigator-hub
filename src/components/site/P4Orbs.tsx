/** The four P's of P4 medicine, each in its own coloured orb. */
const TERMS = [
  { label: "Predictive", color: "#8fd3ff" }, // light blue
  { label: "Preventative", color: "#c4a7ff" }, // light violet
  { label: "Personalized", color: "#a8e63d" }, // lime green
  { label: "Participatory", color: "#c4767a" }, // greyish red
];

const SIZES = {
  sm: "size-[4.75rem] text-[9px] md:size-24 md:text-[11px]",
  lg: "size-36 text-base md:size-44 md:text-xl",
};

export function P4Orbs({ size = "sm" }: { size?: keyof typeof SIZES }) {
  return (
    <span className="flex flex-wrap items-center gap-2 md:gap-4">
      {TERMS.map((t) => (
        <span
          key={t.label}
          className={`flex shrink-0 items-center justify-center rounded-full font-semibold normal-case tracking-normal text-neutral-950 ${SIZES[size]}`}
          style={{
            background: `radial-gradient(circle at 32% 28%, color-mix(in oklab, ${t.color}, white 55%), ${t.color} 55%, color-mix(in oklab, ${t.color}, black 22%))`,
            boxShadow: `0 0 28px color-mix(in srgb, ${t.color} 35%, transparent)`,
          }}
        >
          {t.label}
        </span>
      ))}
    </span>
  );
}

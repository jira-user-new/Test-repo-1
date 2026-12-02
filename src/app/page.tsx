const trees = [
  { x: 60, y: 410, scale: 1.35 },
  { x: 155, y: 355, scale: 1.1 },
  { x: 255, y: 415, scale: 1.3 },
  { x: 365, y: 370, scale: 0.95 },
  { x: 475, y: 435, scale: 1.2 },
  { x: 585, y: 380, scale: 0.9 },
  { x: 705, y: 430, scale: 1.15 },
  { x: 825, y: 370, scale: 0.9 },
  { x: 950, y: 425, scale: 1.25 },
  { x: 1075, y: 370, scale: 0.95 },
  { x: 1200, y: 415, scale: 1.25 },
  { x: 1340, y: 360, scale: 1.05 },
  { x: 1450, y: 425, scale: 1.35 },
];

function PineTree({ x, y, scale }: (typeof trees)[number]) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-5 0h10l2 31h-14z" className="fill-bark" />
      <path d="M0-92-31-42h19l-25 32h24L-29 2h58L13-10h24L12-42h19z" className="fill-pine" />
      <path d="M0-77-19-44h12L-26-15h19L-17-4H7L1-15h17L6-44h12z" className="fill-pine-light" />
    </g>
  );
}

export default function Home() {
  return (
    <main className="bg-meadow text-foreground relative isolate min-h-screen overflow-hidden">
      <div className="bg-sky absolute inset-x-0 top-0 -z-10 h-[58vh]" />
      <div className="bg-sun absolute top-[12%] right-[16%] -z-10 size-20 rounded-full shadow-[0_0_0_16px_var(--color-sun-halo)]" />

      <svg
        aria-label="A quiet country road winding through a forest of evergreen trees"
        className="absolute inset-0 -z-10 h-full w-full"
        role="img"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M0 445Q260 350 470 438T900 420t540 20V900H0z" className="fill-hill-back" />
        <path d="M0 520Q240 400 520 485t480-12 440 15V900H0z" className="fill-hill-front" />
        {trees.map((tree) => (
          <PineTree key={tree.x} {...tree} />
        ))}
        <path d="M684 455 540 900h520L757 455z" className="fill-road" />
        <path d="m704 465-33 188 19 4 40-190z" className="fill-road-edge" />
        <path d="m747 465 39 190-19 4-46-190z" className="fill-road-edge" />
        <path
          d="m716 523-5 42 18 2 5-43zm-10 92-8 60 20 3 8-61zm-17 126-12 82 23 3 13-82z"
          className="fill-road-mark"
        />
        <path d="M0 710q250-110 520-14t470-8q220-73 450 5v207H0z" className="fill-meadow-front" />
        <path d="M0 770q260-85 530-2t500-9q210-68 410 8v133H0z" className="fill-meadow" />
        <path d="M0 672q110-31 205 0" className="stroke-grass fill-none" strokeWidth="3" />
        <path d="M1190 697q115-43 250-4" className="stroke-grass fill-none" strokeWidth="3" />
      </svg>

      <section className="absolute inset-x-0 top-0 flex justify-center px-6 pt-10 text-center sm:pt-14">
        <div className="animate-fade-in max-w-xl">
          <p className="font-heading text-forest text-sm font-semibold tracking-[0.22em] uppercase">
            Take the long way home
          </p>
          <h1 className="font-heading text-ink mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Where the road slows down
          </h1>
          <p className="text-muted-foreground mx-auto mt-4 max-w-[42ch] text-base leading-7">
            A little fresh air, a winding lane, and nowhere else you need to be.
          </p>
        </div>
      </section>

      <p className="text-forest/80 absolute inset-x-0 bottom-6 text-center text-sm font-medium">
        The quiet road through the pines
      </p>
    </main>
  );
}

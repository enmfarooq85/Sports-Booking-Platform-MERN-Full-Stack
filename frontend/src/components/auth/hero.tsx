export default function AuthHero() {
  return (
    <div className="relative h-full min-h-150 overflow-hidden bg-white">
      {/* Image */}
      <img
        src="https://plus.unsplash.com/premium_photo-1671030182691-8d4cef3526c7?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlf8x8fGVufDB8fHx8fA%3D%3D"
        alt="Players enjoying a sports venue"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Soft image treatment */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-[65%] bg-linear-to-t from-black/80 via-black/35 to-transparent" />

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10 md:p-12 lg:p-14">
        <div className="max-w-xl text-white">
          {/* Small label */}
          <p className="mb-6 text-[10px] font-bold tracking-[0.25em] text-white/60 uppercase">
            Your game starts here.
          </p>
          {/* Heading */}
          <h1 className="text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.82] font-black tracking-[-0.06em] uppercase">
            PLAY
            <br />
            MORE.
            <br />
            <span className="text-white/40">PLAY BETTER.</span>
          </h1>
          {/* Description */}
          <p className="mt-7 max-w-md text-sm leading-6 text-white/70 sm:text-base sm:leading-7">
            Find your venue, book your next game, and spend more time playing.
          </p>{" "}
        </div>
      </div>
    </div>
  );
}

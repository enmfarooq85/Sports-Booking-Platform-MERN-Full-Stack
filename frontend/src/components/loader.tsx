export default function LoaderComp() {
  return (
    <div className="bg-cream flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-5">
        {/* Three Dots */}

        <div className="flex items-center gap-2">
          <span className="bg-black h-3 w-3 animate-bounce rounded-full [animation-delay:-0.3s]" />

          <span className="bg-black h-3 w-3 animate-bounce rounded-full [animation-delay:-0.15s]" />

          <span className="bg-black h-3 w-3 animate-bounce rounded-full" />
        </div>

        {/* Loading Text */}

        <p className="text-black1 text-[11px] font-bold tracking-[0.25em] uppercase">
          Loading, Please Wait
        </p>
      </div>
    </div>
  );
}
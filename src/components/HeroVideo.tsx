import Link from "next/link";

export function HeroVideo() {
  return (
    <section className="relative isolate flex min-h-[90vh] w-full items-center overflow-hidden rounded-[3rem] border border-white/10 bg-black/60 px-6 py-28 shadow-2xl backdrop-blur-sm sm:px-10 md:min-h-screen md:rounded-none md:border-none md:px-0 md:py-32 md:shadow-none">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src="/home.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-black/80 via-black/60 to-black/70" />
      <div className="absolute inset-x-10 bottom-0 -z-10 h-64 rounded-t-full bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.4),_transparent_65%)] blur-3xl md:inset-x-40" />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 text-center text-white md:items-start md:text-left">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">
          Barbería Áurea
        </p>
        <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-6xl">
          Maestros del corte, guardianes de tu estilo.
        </h1>
        <p className="text-lg leading-relaxed text-zinc-200 sm:text-xl">
          Un ritual contemporáneo con esencia clásica. Vive un servicio personalizado con barberos expertos,
          productos artesanales y un ambiente diseñado para desconectarte del mundo exterior.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="#agenda"
            className="inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400"
          >
            Reservar cita
          </Link>
          <Link
            href="#servicios"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            Ver servicios
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-[3rem] border border-amber-400/50 bg-gradient-to-br from-amber-100 via-white to-amber-50 px-8 py-16 shadow-xl sm:px-16">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 translate-x-1/3 bg-[radial-gradient(circle_at_top,_rgba(255,240,200,0.6),_transparent_60%)]" />
      <div className="relative space-y-6 text-left sm:max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-700">
          Barbería Áurea
        </p>
        <h1 className="text-4xl font-semibold text-zinc-950 sm:text-5xl">
          Estilo clásico, detalle moderno.
        </h1>
        <p className="text-lg text-zinc-700 sm:text-xl">
          Reserva tu cita y vive una experiencia premium con barberos expertos,
          técnicas de precisión y productos artesanales pensados para ti.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="#agenda"
            className="inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            Reservar cita
          </Link>
          <Link
            href="#servicios"
            className="inline-flex items-center justify-center rounded-full border border-amber-500 px-6 py-3 text-sm font-semibold text-amber-600 transition hover:border-amber-600 hover:text-amber-700"
          >
            Ver servicios
          </Link>
        </div>
      </div>
    </section>
  );
}

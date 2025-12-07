import Image from "next/image";
import { SectionHeading } from "./SectionHeading";

export function MasterBarber() {
  return (
    <section
      id="caleb"
      className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 px-8 py-16 shadow-2xl backdrop-blur sm:px-12 lg:flex lg:items-center lg:gap-16"
    >
      <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-[2.25rem] border border-white/10 bg-black/40 shadow-xl lg:mx-0">
        <Image
          src="/ceo2.png"
          alt="Retrato de Caleb Arsaphat, maestro barbero"
          width={640}
          height={800}
          className="h-full w-full object-cover brightness-90 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-black/50 px-5 py-4 text-sm font-medium text-amber-200 backdrop-blur">
          15 años formando a barberos y perfeccionando el arte del corte.
        </div>
      </div>

      <div className="mt-12 flex-1 space-y-6 text-left lg:mt-0">
        <SectionHeading
          eyebrow="Maestro barbero"
          title="Caleb Arsaphat"
          subtitle="Director creativo de Barbería Áurea, mentor de nuevas generaciones y referente en cortes clásicos con visión contemporánea."
          variant="dark"
        />
        <p className="text-sm leading-7 text-zinc-300">
          Desde los barrios tradicionales de la ciudad hasta escenarios internacionales, Caleb ha dedicado su carrera a
          perfeccionar técnicas de corte y afeitado. Su filosofía combina disciplina artesanal con la calidez de una
          conversación sincera en cada servicio.
        </p>
        <ul className="grid gap-4 text-sm text-zinc-200 sm:grid-cols-2">
          <li className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-amber-400" aria-hidden />
            <span>Más de 15 años creando estilos icónicos de cabello y barba personalizados.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-amber-400" aria-hidden />
            <span>Docente invitado en academias especializadas para formar a los futuros barberos del país.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-amber-400" aria-hidden />
            <span>Dominio de navaja y técnicas de acabado premium con productos artesanales.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-amber-400" aria-hidden />
            <span>Mentoría permanente al equipo de Barbería Áurea para asegurar excelencia y calidez en cada visita.</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

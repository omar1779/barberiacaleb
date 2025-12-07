import { Footer } from "../components/Footer";
import { HeroVideo } from "../components/HeroVideo";
import { MasterBarber } from "../components/MasterBarber";
import { Navbar } from "../components/Navbar";
import { SectionHeading } from "../components/SectionHeading";
import { ServiceCard } from "../components/ServiceCard";

const services = [
  {
    icon: "✂️",
    title: "Corte de Autor",
    description:
      "Asesoría personalizada y acabados de precisión para realzar tu estilo con técnicas clásicas y modernas.",
  },
  {
    icon: "🧴",
    title: "Tratamiento Capilar",
    description:
      "Lavado, exfoliación y masaje revitalizante con productos artesanales para un cuero cabelludo sano.",
  },
  {
    icon: "🧔",
    title: "Ritual de Barba",
    description:
      "Perfilado con navaja, vapor, toalla caliente y aceites esenciales seleccionados para tu tipo de piel.",
  },
];

const highlights = [
  {
    title: "Afilado a mano",
    description:
      "Mantenemos nuestras herramientas con un proceso artesanal que asegura cortes limpios y seguros en cada sesión.",
  },
  {
    title: "Ambiente a medida",
    description:
      "Iluminación cálida, música seleccionada y coctelería de autor para que cada visita sea un momento de pausa.",
  },
  {
    title: "Productos propios",
    description:
      "Formulaciones exclusivas con ingredientes botánicos mexicanos pensadas para nutrir y proteger tu cabello y barba.",
  },
];

const faqs = [
  {
    question: "¿Necesito reservar con anticipación?",
    answer:
      "Recomendamos agendar con al menos 24 horas de anticipación para asegurar tu horario ideal, especialmente fines de semana.",
  },
  {
    question: "¿Aceptan pagos con tarjeta?",
    answer:
      "Sí, aceptamos todas las tarjetas de crédito y débito, además de transferencias y efectivo.",
  },
  {
    question: "¿Tienen productos para venta?",
    answer:
      "Contamos con una línea propia de aceites, bálsamos y ceras que puedes adquirir después de tu servicio.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black pb-24 font-sans text-white">
      <Navbar />
      <main className="flex flex-col gap-28 pt-28">
        <div className="px-6 sm:px-10 md:px-0">
          <HeroVideo />
        </div>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-28 px-6 sm:px-10 lg:px-16">
          <section id="servicios" className="space-y-12">
          <SectionHeading
            eyebrow="Servicios"
            title="Una experiencia de barbería completa"
            subtitle="Cuidamos cada detalle, desde la primera consulta hasta el toque final de fragancia."
            align="center"
            variant="dark"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
          </section>

          <section
          id="artesania"
          className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 px-8 py-16 shadow-2xl backdrop-blur sm:px-16"
        >
          <SectionHeading
            eyebrow="Artesanía"
            title="Hecho por barberos, para barberos"
            subtitle="Reinterpretamos los rituales clásicos con sensibilidad contemporánea para ofrecerte un espacio íntimo y sofisticado."
            variant="dark"
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-black/40 p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-zinc-300">{item.description}</p>
              </div>
            ))}
          </div>
          </section>

          <section
          id="agenda"
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-amber-500/20 via-amber-400/15 to-amber-500/10 px-8 py-16 shadow-2xl backdrop-blur-sm sm:px-16"
        >
          <div className="absolute inset-y-0 left-0 w-1/3 -translate-x-1/2 bg-[radial-gradient(circle_at_center,_rgba(252,211,77,0.35),_transparent_70%)]" />
          <div className="relative flex flex-col gap-8 text-center sm:text-left">
            <SectionHeading
              eyebrow="Reserva"
              title="Agenda tu próxima visita"
              subtitle="Atención personalizada de martes a sábado. Escríbenos por WhatsApp o llámanos para coordinar tu horario ideal."
              variant="dark"
            />
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
              <div className="space-y-2 text-sm text-zinc-200">
                <p className="font-semibold text-white">Horarios</p>
                <p>Martes a viernes: 10:00 - 20:00</p>
                <p>Sábados: 09:00 - 18:00</p>
              </div>
              <a
                href="https://wa.me/50764649970"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-black/80 px-6 py-3 text-sm font-semibold text-amber-300 transition hover:bg-black/60 sm:w-auto"
              >
                <span>Reserva por WhatsApp</span>
              </a>
            </div>
          </div>
          </section>

          <section id="faq" className="space-y-10">
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Todo lo que necesitas saber"
            subtitle="Si tienes otra duda, escríbenos por WhatsApp y estaremos felices de ayudarte."
            align="center"
            variant="dark"
          />
          <div className="divide-y divide-white/10 rounded-[2.5rem] border border-white/10 bg-black/60 p-8 shadow-2xl backdrop-blur sm:p-12">
            {faqs.map((item) => (
              <div key={item.question} className="space-y-3 py-6 first:pt-0 last:pb-0">
                <h3 className="text-lg font-semibold text-white">{item.question}</h3>
                <p className="text-sm leading-6 text-zinc-300">{item.answer}</p>
              </div>
            ))}
          </div>
          </section>

          <MasterBarber />
        </div>
      </main>
      <Footer />
    </div>
  );
}

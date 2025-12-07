type ServiceCardProps = {
  icon: string;
  title: string;
  description: string;
};

export function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur transition hover:-translate-y-1 hover:border-amber-400/60 hover:bg-white/10">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/20 text-2xl text-amber-300">
        <span role="img" aria-hidden>
          {icon}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-300">{description}</p>
    </article>
  );
}

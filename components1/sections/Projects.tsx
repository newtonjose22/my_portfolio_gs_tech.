const projects = [
  ["Sistema de vendas", "Gestão de vendas.", "Python, Django"],
  ["API de gestão", "Back-end para gerir colaboradores e facturas.", "FastAPI, PostgreSQL"],
  ["Gestão de táxis", "Aplicação desktop para uma empresa de táxis.", "Java"],
  ["Portal escolar", "Portal web para o Instituto Politécnico Giavissama & Filhos.", "Web"],
];

export default function Projects() {
  return (
    <section id="projectos">
      <h2 className="title">Projectos</h2>
      <ul className="divide-y divide-line border-y border-line">
        {projects.map(([name, text, tech]) => (
          <li key={name} className="py-5 md:flex md:items-center md:justify-between md:gap-6">
            <div>
              <h3 className="text-lg font-bold">{name}</h3>
              <p className="text-soft">{text}</p>
            </div>
            <p className="mt-2 text-sm text-neon md:mt-0 md:shrink-0">{tech}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

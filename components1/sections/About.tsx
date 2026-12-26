import Photo from "../Photo";

export default function About() {
  return (
    <section id="sobre">
      <h2 className="title">Sobre mim</h2>
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <Photo base="/img/ABOUT/perfil_camisa_python" alt="Newton José com camisa de Python" />
        <div className="space-y-4 text-soft leading-relaxed">
          <h3 className="text-2xl font-bold text-neon">Eu sou Newton José</h3>
          <p>Desenvolvedor Full Stack, com foco em aplicações Web, Desktop e Mobile, atuando também como freelancer.</p>
          <p>Iniciei a minha jornada na programação em 2024, através de cursos de programação e eletrónica. Python e C foram as minhas primeiras linguagens.</p>
          <p>Sou também entusiasta da Inteligência Artificial, área que me interessa desde 2023.</p>
          <ul className="space-y-2 text-mist">
            {["Aplicações Web", "Aplicações Desktop e Mobile", "Resolução de problemas"].map((s) => (
              <li key={s} className="rounded-xl border border-line bg-card px-4 py-3">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

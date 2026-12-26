import Photo from "../Photo";

export default function Hero() {
  return (
    <section id="home" className="flex flex-col-reverse gap-10 text-center md:flex-row md:items-center md:justify-between md:text-left md:py-24">
      <div>
        <h1 className="text-4xl md:text-6xl font-bold">Olá, sou o Newton</h1>
        <p className="mt-3 text-2xl font-semibold text-neon">Desenvolvedor Full Stack</p>
        <p className="mt-4 max-w-md text-soft">Crio soluções simples, firmes e eficientes, com paixão e precisão.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
          <a className="btn solid" href="#contactos">Falar comigo</a>
          <a className="btn" href="https://github.com/newtonjose22" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
      <Photo base="/img/HERO/perfil_evento" alt="Newton José num evento" />
    </section>
  );
}

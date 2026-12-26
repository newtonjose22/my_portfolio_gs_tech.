import Image from "next/image";

const links = [["Início", "home"], ["Sobre", "sobre"], ["Habilidades", "habilidades"], ["Projectos", "projectos"], ["Contacto", "contactos"]];

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-ink/85 backdrop-blur border-b border-line">
      <nav className="max-w-5xl mx-auto px-5 py-3 flex flex-col items-center gap-2 md:flex-row md:justify-between">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold">
          <Image src="/img/PNG/gs-tech-48.png" width={36} height={36} alt="" />
          <span><span className="text-neon">Gs</span>Tech</span>
        </a>
        <ul className="flex w-full justify-between text-sm md:w-auto md:gap-7">
          {links.map(([label, id]) => (
            <li key={id}><a className="hover:text-neon" href={`#${id}`}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
export default Header;

export function Footer() {
  return (
    <footer className="border-t border-line py-8 px-5 text-center text-sm text-soft">
      © 2026 GS Tech. Desenvolvido por Newton José.
    </footer>
  );
}

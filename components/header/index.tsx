
import Link from 'next/link';
import Image from 'next/image';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-xl border-b border-white/10">
      <nav className="flex flex-wrap justify-between items-center gap-4 px-6 py-3 max-w-7xl mx-auto">

        <Link href="#home" className="flex items-center gap-2">
          <Image
            src="/img/PNG/gs-tech-48.png"
            width={48}
            height={48}
            alt="GS Tech logo"
          />

          <span className="text-xl font-bold text-white">
            <span className="text-[#39FF14]">Gs</span>
            Tech<span className="text-[#39FF14]">.</span>
          </span>
        </Link>

        <ul className="flex flex-wrap items-center gap-5 text-sm font-medium">
          {[
            ['HOME', '#home'],
            ['SOBRE', '#sobre'],
            ['HABILIDADES', '#habilidades'],
            ['TECNOLOGIAS', '#tecnologias'],
            ['PROJECTOS', '#projectos'],
          ].map(([label, href]) => (
            <li key={href}>
              <Link
                href={href}
                className="text-white transition-colors hover:text-[#39FF14] hover:underline hover:decoration-[#39FF14] hover:underline-offset-4"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#contactos"
          className="px-5 py-2 rounded-md border border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14] hover:text-black transition-all"
        >
          Contactos
        </Link>

      </nav>
    </header>
  );
}

export default Header;

export function Footer() {
  return (
    <footer className="mt-12 pt-6 border-t border-white/10 flex flex-col items-center justify-center gap-2 text-sm text-gray-500 text-center">

      <p>
        © 2026 GS Tech. Todos os direitos reservados.
      </p>

      <p>
        Desenvolvido por Newton{' '}
        <span className="text-[#39FF14]">José</span>
      </p>

    </footer>
  );
}

function Skill({ stack, value, icon }: { stack: string, value: number, icon: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="flex items-center gap-2 text-white font-medium">
          <span className="text-[#39FF14] text-lg w-6 text-center">{icon}</span>
          {stack}
        </span>
        <span className="text-white/60 text-sm">{value}%</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#39FF14] rounded-full shadow-[0_0_10px_#39FF14]"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-8 bg-[#0a0a0f]">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-[#39FF14] tracking-[0.3em] text-xs mb-3">
          Habilidades
        </p>
        <h2 className="text-center text-3xl md:text-4xl font-bold text-white mb-16">
          Tecnologias que Domino
        </h2>

        <div className="grid md:grid-cols-3 gap-x-12 gap-y-8">
          <Skill stack="HTML" value={95} icon="H" />
          <Skill stack="Flutter" value={65} icon="F" />
          <Skill stack="Node.js" value={75} icon="N" />
          <Skill stack="CSS" value={90} icon="C" />
          <Skill stack="Next.js" value={80} icon="N" />
          <Skill stack="Tailwind CSS" value={90} icon="T" />
          <Skill stack="JavaScript" value={90} icon="JS" />
          <Skill stack="Python" value={85} icon="Py" />
          <Skill stack="PHP" value={70} icon="p" />
          <Skill stack="C" value={60} icon="C" />
          <Skill stack="Java" value={65} icon="J" />
          <Skill stack="React Native" value={67} icon="R" />
        </div>
      </div>
    </section>
  );
}
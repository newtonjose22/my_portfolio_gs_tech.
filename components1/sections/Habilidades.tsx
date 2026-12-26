// Nível de 0 a 10: ajuste ao seu conhecimento real
const skills: [string, number][] = [
  ["Python", 8], ["C", 6], ["JavaScript", 7], ["Dart", 6], ["HTML e CSS", 8], ["Tailwind CSS", 7],
  ["Django", 7], ["FastAPI", 7], ["Pandas", 6], ["Flutter", 6], ["Node.js", 6], ["Next.js", 6],
];

export default function Skills() {
  return (
    <section id="habilidades">
      <h2 className="title">Habilidades</h2>
      <ul className="grid gap-x-16 gap-y-5 md:grid-cols-2">
        {skills.map(([name, level]) => (
          <li key={name} className="flex items-center justify-between gap-3">
            <span>{name}</span>
            <span className="flex gap-1.5" role="img" aria-label={`${level} de 10`}>
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} className={`size-2.5 rounded-full ${i < level ? "bg-neon" : "bg-line"}`} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

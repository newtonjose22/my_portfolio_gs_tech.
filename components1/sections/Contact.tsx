"use client";
import type { FormEvent } from "react";

const links = [
  ["WhatsApp", "https://wa.me/244950846304"],
  ["Email", "mailto:newtonjosedomingos@gmail.com"],
  ["LinkedIn", "https://www.linkedin.com/in/nilton-domingos-2633b2246/"],
  ["GitHub", "https://github.com/newtonjose22"],
];

export default function Contact() {
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = `${d.get("message")}\n\n${d.get("name")} (${d.get("email")})`;
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (via === "email") {
      window.location.href = `mailto:newtonjosedomingos@gmail.com?subject=${encodeURIComponent("Contacto pelo portfólio")}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/244950846304?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  }

  return (
    <section id="contactos">
      <h2 className="title">Contacto</h2>
      <form onSubmit={send} className="mx-auto max-w-xl space-y-4 rounded-3xl border border-line bg-card p-5 md:p-8">
        <label className="block">Nome<input className="field" name="name" required /></label>
        <label className="block">Email<input className="field" name="email" type="email" required /></label>
        <label className="block">Mensagem<textarea className="field" name="message" rows={5} required /></label>
        <div className="flex flex-wrap gap-3">
          <button className="btn solid" value="whatsapp">Enviar por WhatsApp</button>
          <button className="btn" value="email">Enviar por email</button>
        </div>
      </form>
      <ul className="mt-8 flex flex-wrap justify-center gap-5 text-soft">
        {links.map(([label, href]) => (
          <li key={label}><a className="hover:text-neon" href={href} target="_blank" rel="noreferrer">{label}</a></li>
        ))}
      </ul>
    </section>
  );
}

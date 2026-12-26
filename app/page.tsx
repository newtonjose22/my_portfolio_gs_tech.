import Header, { Footer } from "@/components/header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Habilidades";


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
   
      </main>
      <Footer />
    </>
  );
}

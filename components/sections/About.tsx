import Image from "next/image";

export default function About(){
    return (
        <section className="flex flex-col ">
        <header className="flex flex-row items-center py-4 text-4xl">
            Sobre Me
            </header>            
        <div>
                 <Image 
                              src="/img/HERO/hero.JPG" 
                              alt="Hero-image" width={250} height={200}
                              />


                <div className="w-[300px] gap-4 px-4 py-4" >
           
           <h1 className='text-2xl'>
            Eu sou <span className="text-[#39FF14]">Newton</span> José <span className='text-[#39FF14]'>.</span>
            </h1>
           
           <p>Desenvolvedor FullStack, com foco no Desenvolvimento Web, Desktop, Mobile e Freelancer</p>
           <p>Programador desde 2024, comecei  com cursos de programação e eletronica, tendo como as minhas primeiras  linguagens: Python e C.</p>
            <p>Sempre me dediquei em criar soluções simples e eficazes com base na excelência e dedicação</p>                
          <p>Entusiasta em Inteligência Artificial (IA), desde 2023.</p>
    
                
            </div>
        </div>
        </section>
    )
}
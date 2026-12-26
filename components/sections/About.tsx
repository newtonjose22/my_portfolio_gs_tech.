import Image from "next/image";

export default function About(){
    return (
        <section className="flex flex-col py-28 px-8">
        <header className="flex flex-row items-center justify-center py-4 text-4xl">
            <h1 className="text-4xl">Sobre Me</h1>
            </header>            
        <div className="flex flex-row justify-between px-8 mt-8">
                 <Image 
                              src="/img/ABOUT/About.png" 
                              alt="Hero-image" width={250} height={150}
                              />


                <div className="flex flex-col gap-4 w-[400px]  " >
           
           <h1 className='text-2xl'>
            Eu sou <span className="text-[#39FF14]">Newton</span> José <span className='text-[#39FF14]'>.</span>
            </h1>
           
           
            <p>
              Desenvolvedor Full Stack, com foco no desenvolvimento de aplicações
              Web, Desktop e Mobile, atuando também como freelancer.
            </p>

    
            <p>
              Sou também entusiasta da Inteligência Artificial (IA), área
              pela qual me interesso desde 2023.
            </p>

    
                
            </div>
        </div>
        </section>
    )
}
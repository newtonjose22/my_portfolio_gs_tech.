import Link from 'next/link';
import Image from 'next/image';


export default function Hero(){

    return (
        <section className='flex flex-row justify-between items-center py-4 px-8'>
            <div className='flex flex-col gap-4'>
                <h1 className='text-6xl'><span className="text-[#39FF14]">Newton</span> José<span className='text-[#39FF14]'>.</span></h1>
                <h2 className='text-2xl text-[#39FF14]'>Desenvolvedor FullStack</h2>
                <p className='w-[400px]'>Criando soluções firmes e duradoras com foco na eficiência e execelencia. Paixão e precisão.</p>
            </div>
            <div>
                <Image className="rounded-full " 
                src="/img/HERO/hero.JPG" 
                alt="Hero-image" width={250} height={200}
                />
            </div>

        </section>
    )
}
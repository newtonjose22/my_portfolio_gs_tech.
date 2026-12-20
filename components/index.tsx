import Link from 'next/link':
import Image from 'next/image'

export function Header(){

    return(
        <header className="flex flex-row justify-between items-center gap-4 px-6 py-3 sticky top-0 z-50 w-full bg-black/80 backdropblur-xl">
            
            <div className='flex flex-row justify-between items-center gap-4'>
                <Image src="/img/PNG/gs_portfolio/public/img/PNG/gs-tech-48.png" width={200} height={200} alt='avatat' />

                <span className='text-[#39FF14]'>Gs</span> Tech<span className='text-[#39FF14]'>.</span>

            </div>

            <ul className='flex flex-row justify-between gap-4'>
            <li><a href="" className='no-underline text-white hover:text-[#39FF14] hover:underline hover:decoratiion-[#39FF14] hover:decoration-2 hover:underkine-offset-4'>HOME</a></li>
            
            <li><a href="" className='no-underline text-white hover:text-[#39FF14] hover:underline hover:decoratiion-[#39FF14] hover:decoration-2 hover:underkine-offset-4'>SOBRE</a></li>
            
            <li><a href="" className='no-underline text-white hover:text-[#39FF14] hover:underline hover:decoratiion-[#39FF14] hover:decoration-2 hover:underkine-offset-4'>HABILIDADES</a></li>
            
            <li><a href="" className='no-underline text-white hover:text-[#39FF14] hover:underline hover:decoratiion-[#39FF14] hover:decoration-2 hover:underkine-offset-4'>TECNOLOGIAS E LINGUAGENS</a></li>
            
            <li><a href="" className='no-underline text-white hover:text-[#39FF14] hover:underline hover:decoratiion-[#39FF14] hover:decoration-2 hover:underkine-offset-4'>PROJECTOS</a></li>

            </ul>
            
            <li><a href="" className='no-underline text-white hover:text-[#39FF14] hover:underline hover:decoratiion-[#39FF14] hover:decoration-2 hover:underkine-offset-4'>CONTACTOS</a></li>

        

        </header>
    )
}

export function Footer(){
    return(
        <footer>
            <p></p>
        </footer>
    )
}
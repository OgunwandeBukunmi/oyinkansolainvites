// import { useNavigate } from 'react-router-dom'
import HeartGallery from '../componenets/heartfunction.tsx'

export default function Heart() {
    // const navigate = useNavigate()
    let images = ['/1.webp', '/2.webp', '/3.webp', '/4.webp', '/5.webp', '/6.webp', '/7.webp', '/8.webp', '/1.webp', '/2.webp', '/3.webp', '/4.webp', '/5.webp', '/1.webp', '/4.webp']
    return (
        <section className='relative w-full h-screen flex items-center justify-center '>
            {/* <button className=' absolute z-50 top-15 left-15 text-white hover:scale-[1.09] hover:text-[#783F8E]' onClick={() => navigate("/")}>
                👈🏾Home
            </button> */}
            <HeartGallery images={images} />
        </section>

    )
}
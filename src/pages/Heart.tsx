// import { useNavigate } from 'react-router-dom'
import HeartGallery from '../componenets/heartfunction.tsx'

export default function Heart() {
    // const navigate = useNavigate()
    let images = ['/1.jpg', '/2.jpg', '/3.jpg', '/4.jpg', '/5.jpg', '/6.jpg', '/7.jpg', '/8.jpg', '/1.jpg', '/2.jpg', '/3.jpg', '/4.jpg', '/5.jpg', '/1.jpg', '/4.jpg']
    return (
        <section className='relative w-full h-screen flex items-center justify-center '>
            {/* <button className=' absolute z-50 top-15 left-15 text-white hover:scale-[1.09] hover:text-[#783F8E]' onClick={() => navigate("/")}>
                👈🏾Home
            </button> */}
            <HeartGallery images={images} />
        </section>

    )
}
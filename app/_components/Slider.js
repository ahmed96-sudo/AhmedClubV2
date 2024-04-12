'use client'
import Image from 'next/image'
import AliceCarousel from 'react-alice-carousel';
import "react-alice-carousel/lib/alice-carousel.css";

const Slider1 = () => {
    return (
        <AliceCarousel animationType='fadeout' infinite autoPlay autoPlayInterval={2000}>
            <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-[750px] h-[350px]'
                width={700}
                height={700}
            />
            <Image
                src="/cardio.jpg"
                alt="slides"
                className='w-[750px] h-[350px]'
                width={700}
                height={700}
            />
            <Image
                src="/mobility.webp"
                alt="slides"
                className='w-[750px] h-[350px]'
                width={700}
                height={700}
            />
            <Image
                src="/strength-training.jpg"
                alt="slides"
                className='w-[750px] h-[350px]'
                width={700}
                height={700}
            />
            <Image
                src="/yoga.jpg"
                alt="slides"
                className='w-[750px] h-[350px]'
                width={700}
                height={700}
            />
        </AliceCarousel>
    );
}

export default Slider1;
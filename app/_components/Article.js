'use client';
import Image from 'next/image'
import Link from 'next/link';

/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full h-[94%] object-cover'
                width={700}
                height={700}
            /> */
// #D7FB00
const Article = () => {
    return (
        <div className='h-[480px] w-[33%] mr-[10px] hover:scale-[1.1] transition-all duration-400'>
            <div className='h-[250px] w-full flex justify-center items-center'>
                <Image src="/opening.jpg" alt="Home Logo" className='w-[97%] h-[97%] object-cover' width={200} height={200}/>
            </div>
            <div className='w-full flex flex-col'>
                <div className='h-[40px] w-full flex justify-center items-center'>
                    <Link className='font-black text-white text-[18px] hover:text-[#D7FB00]' href="/blog/post1">The Most expensive Article</Link>
                </div>
                <div className='h-[100px] w-full'>
                    <p className='h-full w-full text-white text-[15px] text-center'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis...</p>
                </div>
                <div className='h-[80px] w-full flex justify-center items-center'>
                    <Link className='py-2.5 px-5 text-[18px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-black hover:text-white hover:border-white w-[150px] transition-all duration-300 rounded-[20px] text-center' href="/blog/post1">Read More</Link>
                </div>
            </div>
        </div>
    )
}
export default Article;
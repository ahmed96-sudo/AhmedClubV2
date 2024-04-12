import Image from 'next/image'
import Link from 'next/link';
import Joinnowbtn from './Joinnowbtn'
/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full'
                width={700}
                height={700}
            /> */

const Beforefoot = () => {
    return (
        <section className='flex mb-[70px]'>
            <div className='w-[30%] pt-[70px]'>
                <a href="/">
                    <Image
                        src="/ahmedgymbranding.jpg"
                        alt="Home Logo"
                        className='w-[100px]'
                        width={700}
                        height={700}
                    />
                </a>
            </div>
            <div className="w-[30%] pt-[70px]">
                <ul className='mr-[150px] float-right'>
                    <li className='pb-[10px]'><Link href="./Programs" className='hover:text-[#D7FB00]'>Programs</Link></li>
                    <li className='pb-[10px]'><Link href="./membership" className='hover:text-[#D7FB00]'>Membership</Link></li>
                    <li className='pb-[10px]'><Link href="./signin" className='hover:text-[#D7FB00]'>Sign in</Link></li>
                    <li className='pb-[10px]'><Link href="./blog" className='hover:text-[#D7FB00]'>Blog</Link></li>
                    <li className='pb-[10px]'><Link href="./Contact" className='hover:text-[#D7FB00]'>Contact us</Link></li>
                    <li className='pb-[10px]'><Link href="./about" className='hover:text-[#D7FB00]'>About us</Link></li>
                    <li className='pb-[10px]'><Link href="./faq" className='hover:text-[#D7FB00]'>FAQ</Link></li>
                    <li className='pb-[10px]'><Link href="./store" className='hover:text-[#D7FB00]'>Store</Link></li>
                </ul>
            </div>
            <div className='border-l-[2px] h-[260px] border-[#D7FB00] pr-[10px] mt-[70px]'></div>
            <div className='w-[30%] pt-[70px] pl-[30px]'>
                <div>
                    <h1 className='fontfamilyanton text-[30px]'>GAIN YOUR CHANGE NOW!</h1>
                </div>
                <div>
                    <p className='text-[#999] mt-[10px]'>
                        Stay Motivated and engaged with a little help from<br></br>a supportive community of other members.
                    </p>
                </div>
                <div className='mt-[20px]'>
                    <Joinnowbtn />
                </div>
            </div>
        </section>
     );
}

export default Beforefoot;
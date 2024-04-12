import Image from 'next/image'
import Link from 'next/link'
/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full'
                width={700}
                height={700}
            /> */

const Foot = () => {
    return (
        <footer className="flex">
            <div className="mb-[50px]">
                <p className=' text-[#999] text-sm'>COPYRIGHT &copy; 2023 AHMEDGYM. ALL RIGHTS RESERVED.<br/><Link href='/terms' className='hover:text-[#D7FB00]'>TERMS and PRIVACY POLICY</Link></p>
            </div>
            <div className='ml-auto flex'>
                <Link href='https://www.Twitter.com' className='mr-[20px] rounded-[50%]'>
                    <Image
                        src="/twittericon.png"
                        alt="twitter"
                        className='w-[30px] h-[30px] cursor-pointer'
                        width={30}
                        height={30}
                    />
                </Link>
                <Link href='https://www.Facebook.com' className='rounded-[50%]'>
                    <Image
                        src="/facebook.svg"
                        alt="facebook"
                        className='w-[30px] h-[30px] cursor-pointer bg-white'
                        width={30}
                        height={30}
                    />
                </Link>
            </div>
        </footer>
     );
}

export default Foot;
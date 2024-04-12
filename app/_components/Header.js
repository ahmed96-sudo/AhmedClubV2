import Image from 'next/image'
import Link from 'next/link';

const Header = () => {
    return (
        <div className='flex flex-row w-full items-center'>
            <div className='flex w-3/12 items-center'>
                <a href="/">
                    <Image
                    src="/ahmedgymbranding.jpg"
                    alt="Home Logo"
                    className='py-3'
                    width={100}
                    height={24}
                    priority
                    />
                </a>
            </div>
            <nav className='flex flex-row justify-end items-center w-9/12 gap-8 font-semibold font-sans'>
                <Link className='hover:text-[#D7FB00]' href="./Contact">
                        Contact us
                </Link>
                <Link className='hover:text-[#D7FB00]' href="./about">
                        About us
                </Link>
                <Link className='hover:text-[#D7FB00]' href="./Programs">
                        Programs
                </Link>
                <Link className='hover:text-[#D7FB00]' href="./blog">
                        Blog
                </Link>
                <Link href="./signin">
                    <button className='py-2.5 px-5 text-sm font-medium text-white focus:outline-none bg-black rounded-[50px] border border-white hover:bg-gray-100 hover:text-black transition-all duration-300'>
                        SIGN IN FOR MEMBERS
                    </button>
                </Link>
            </nav>
        </div>
    );
}

export default Header;
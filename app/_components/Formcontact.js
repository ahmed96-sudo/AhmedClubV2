import Image from 'next/image'
import Link from 'next/link'
/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full'
                width={700}
                height={700}
            /> */
// #D7FB00
const Formcontact = () => {
    return (
        <section className='flex containe'>
            <div className='w-[50%] h-full mt-[40px] flex flex-col'>
                <h3 className='text-center font-black text-[40px] mb-[20px]'>Contact us</h3>
                <p className='mb-[20px] text-[#999]'>We&apos;re open for any suggestion or just to have a chat</p>
                <div className="flex flex-col justify-center items-center h-[350px] w-full">
                    <div className="w-full h-[25%] flex flex-row">
                        <div className='h-full w-[30%] flex justify-center items-center'>
                            <Image
                                src="/phone-solid.svg"
                                alt="phone Logo"
                                className='w-[50px] rounded-[50%] h-[50px] bg-white'
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className='h-full w-[70%] pl-[20px] text-[20px] flex flex-row justify-center items-center'>
                            <p className='text-white h-[30px]'>Phone:</p>&nbsp;<Link className='text-[#999] hover:text-[#D7FB00] h-[30px]' href="tel:+201144158673">+201144158673</Link>
                        </div>
                    </div>
                    <div className="w-full h-[25%] flex flex-row">
                        <div className='h-full w-[30%] flex justify-center items-center'>
                            <Image
                                src="/telegram.svg"
                                alt="telegram Logo"
                                className='w-[50px] rounded-[50%] h-[50px] bg-white'
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className='h-full w-[70%] pl-[20px] text-[20px] flex flex-row justify-center items-center'>
                            <p className='text-white h-[30px]'>Email:</p>&nbsp;<Link className='text-[#999] hover:text-[#D7FB00] h-[30px]' href="email:asyd21855@gmail.com">asyd21855@gmail.com</Link>
                        </div>
                    </div>
                    <div className="w-full h-[25%] flex flex-row">
                        <div className='h-full w-[30%] flex justify-center items-center'>
                            <Image
                                src="/facebook.svg"
                                alt="telegram Logo"
                                className='w-[50px] rounded-[50%] h-[50px] bg-white'
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className='h-full w-[70%] pl-[20px] text-[20px] flex flex-row justify-center items-center'>
                            <p className='text-white h-[30px]'>Facebook:</p>&nbsp;<Link className='text-[#999] hover:text-[#D7FB00] h-[30px]' href="https://www.facebook.com">Ahmed Saeed</Link>
                        </div>
                    </div>
                    <div className="w-full h-[25%] flex flex-row">
                        <div className='h-full w-[30%] flex justify-center items-center'>
                            <Image
                                src="/twitter.svg"
                                alt="telegram Logo"
                                className='w-[50px] rounded-[50%] h-[50px] bg-white'
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className='h-full w-[70%] pl-[20px] text-[20px] flex flex-row justify-center items-center'>
                            <p className='text-white h-[30px]'>Twitter:</p>&nbsp;<Link className='text-[#999] hover:text-[#D7FB00] h-[30px]' href="https://www.twitter.com">Ahmed Saeed</Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className='border-l-[2px] h-full border-[#999] pr-[10px]'></div>
            <div className='w-[50%] h-full mt-[40px] ml-[20px] flex flex-col'>
                <h3 className='text-center font-black text-[40px] mb-[20px]'>Send us a message</h3>
                <p className='mb-[20px]'>&quot;<span className='text-red-600'>*</span>&quot; indicates required fields</p>
                <form className='flex flex-col'>
                    <div className='flex flex-col mb-[20px]'>
                        <label className='text-[17px]'>Name(<span className='text-red-600'>*</span>):</label>
                        <input className='rounded-[3px] pl-[10px] h-[45px] mt-[10px] text-black' type="text" placeholder='Name' required maxLength={20} />
                    </div>
                    <div className='flex flex-col mb-[20px]'>
                        <label className='text-[17px]'>Email(<span className='text-red-600'>*</span>):</label>
                        <input className='rounded-[3px] pl-[10px] h-[45px] mt-[10px] text-black' type="email" placeholder='Email' required maxLength={20} />
                    </div>
                    <div className='flex flex-col mb-[20px]'>
                        <label className='text-[17px]'>Message(<span className='text-red-600'>*</span>):</label>
                        <textarea className='rounded-[3px] pl-[10px] mt-[10px] pt-[10px] text-black' placeholder='Message' cols="50" rows="6"></textarea>
                    </div>
                    <button className='py-2.5 px-5 text-[20px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-white hover:text-black hover:border-white transition-all duration-300 rounded-[10px] mt-[20px]'>Send Message</button>
                </form>
            </div>
        </section>
     );
}

export default Formcontact;
import Image from 'next/image'
/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full'
                width={700}
                height={700}
            /> */

const Insta = () => {
    return (
        <section>
            <div className="flex flex-row">
                <div>
                    <div className='flex flex-row mt-[80px]'>
                        <div className="flex flex-row">
                            <div className='border-l-[2px] h-[40px] border-white pr-[10px] rotate-[15deg]'></div>
                            <div className='border-l-[2px] h-[40px] border-white opacity-75 pr-[10px] rotate-[15deg]'></div>
                            <div className='border-l-[2px] h-[40px] border-white opacity-50 pr-[10px] rotate-[15deg]'></div>
                            <div className='border-l-[2px] h-[40px] border-white opacity-25 rotate-[15deg]'></div>
                        </div>
                        <div className='ml-[20px]'>
                            <h1 className='text-4xl fontfamilyanton'>ON INSTAGRAM</h1>
                        </div>
                    </div>
                    <div>
                        <p className='text-[#999] mt-[30px]'>
                            Gains up your routine with our growing library of<br></br>workouts led by our world-class trainers.
                        </p>
                    </div>
                </div>
                <div className="text-[#D7FB00] text-4xl fontfamilyanton mt-[80px] ml-auto">#JOINAHMEDGYM</div>
            </div>
            <div className='h-[450px] w-[98%] flex flex-row mt-[70px] whitespace-nowrap overflow-y-hidden overflow-x-hidden'>
                <Image
                    src="/opening.jpg"
                    alt="Home Logo"
                    className='w-[330px] h-[330px] mr-[30px]'
                    width={700}
                    height={700}
                />
                <Image
                    src="/opening.jpg"
                    alt="Home Logo"
                    className='w-[330px] h-[330px] mr-[30px]'
                    width={700}
                    height={700}
                />
                <Image
                    src="/opening.jpg"
                    alt="Home Logo"
                    className='w-[330px] h-[330px] mr-[30px]'
                    width={700}
                    height={700}
                />
                <Image
                    src="/opening.jpg"
                    alt="Home Logo"
                    className='w-[330px] h-[330px] mr-[30px]'
                    width={700}
                    height={700}
                />
                <Image
                    src="/opening.jpg"
                    alt="Home Logo"
                    className='w-[330px] h-[330px] mr-[30px]'
                    width={700}
                    height={700}
                />
                <Image
                    src="/opening.jpg"
                    alt="Home Logo"
                    className='w-[330px] h-[330px]'
                    width={700}
                    height={700}
                />
            </div>
        </section>
     );
}
export default Insta;
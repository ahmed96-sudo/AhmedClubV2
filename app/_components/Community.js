import Joinnowbtn from './Joinnowbtn'
import Image from 'next/image'
/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full'
                width={700}
                height={700}
            /> */
const Community = () => {
    return (
        <section className='flex flex-row'>
            <div className='w-1/2'>
                <div className='flex flex-row mt-[150px]'>
                    <div className="flex flex-row">
                        <div className='border-l-[2px] h-[40px] border-white pr-[10px] rotate-[15deg]'></div>
                        <div className='border-l-[2px] h-[40px] border-white opacity-75 pr-[10px] rotate-[15deg]'></div>
                        <div className='border-l-[2px] h-[40px] border-white opacity-50 pr-[10px] rotate-[15deg]'></div>
                        <div className='border-l-[2px] h-[40px] border-white opacity-25 rotate-[15deg]'></div>
                    </div>
                    <div className='ml-[20px]'>
                        <h1 className='text-4xl fontfamilyanton'>SUPPORTIVE COMMUNITY</h1>
                    </div>
                </div>
                <div>
                    <p className='text-[#999] mt-[30px]'>
                        Stay Motivated and engaged with a little help from a supportive<br></br>community of other members.
                    </p>
                </div>
                <div className='h-[200px] w-full pt-[40px]'>
                    {/* <Membercards /> */}
                    <Joinnowbtn />
                </div>
            </div>
            <div className='w-1/2 flex flex-row mt-[150px] justify-end'>
                <Image
                    src="/celeb1.jpg"
                    alt="Home Logo"
                    className='rounded-[50%] h-[150px] w-[150px] object-cover mr-[-46px]'
                    width={700}
                    height={700}
                />
                <Image
                    src="/celeb5.jpeg"
                    alt="Home Logo"
                    className='rounded-[50%] h-[150px] w-[150px] object-cover mr-[-46px] border-l-black border-l-8'
                    width={700}
                    height={700}
                />
                <Image
                    src="/celeb4.jpg"
                    alt="Home Logo"
                    className='rounded-[50%] h-[150px] w-[150px] object-cover border-l-black border-l-8'
                    width={700}
                    height={700}
                />
            </div>
        </section>
     );
}
export default Community;
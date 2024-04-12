import Image from 'next/image'
{/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            /> */}
import SliderV2 from './SliderV2';
const Ourprograms = () => {
    return (
        <section>
            <div className='flex flex-row mt-[100px]'>
                <div className="flex flex-row">
                    <div className='border-l-[2px] h-[40px] border-white pr-[10px] rotate-[15deg]'></div>
                    <div className='border-l-[2px] h-[40px] border-white opacity-75 pr-[10px] rotate-[15deg]'></div>
                    <div className='border-l-[2px] h-[40px] border-white opacity-50 pr-[10px] rotate-[15deg]'></div>
                    <div className='border-l-[2px] h-[40px] border-white opacity-25 rotate-[15deg]'></div>
                </div>
                <div className='ml-[20px]'>
                    <h1 className='text-4xl fontfamilyanton'>OUR PROGRAMS</h1>
                </div>
            </div>
            <div>
                <p className='text-[#999] mt-[30px]'>
                    Gains up your routine with our growing library of<br></br>workouts led by our world-class trainers.
                </p>
            </div>
            <div className='h-[500px] w-auto overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbarcustom'>
                <SliderV2 />
            </div>
        </section>
    );
}
 
export default Ourprograms;
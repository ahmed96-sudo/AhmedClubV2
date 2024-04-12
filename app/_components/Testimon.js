import Testmoncard from "./Testmoncard";
const Testimon = () => {
    return (
        <section className="bg-white h-[730px] w-full">
            <div className="containe">
                <div className='flex flex-row h-[100px] mt-[100px] pt-[50px]'>
                    <div className="flex flex-row">
                        <div className='border-l-[2px] h-[40px] border-[#999] pr-[10px] rotate-[15deg]'></div>
                        <div className='border-l-[2px] h-[40px] border-[#999] opacity-75 pr-[10px] rotate-[15deg]'></div>
                        <div className='border-l-[2px] h-[40px] border-[#999] opacity-50 pr-[10px] rotate-[15deg]'></div>
                        <div className='border-l-[2px] h-[40px] border-[#999] opacity-25 rotate-[15deg]'></div>
                    </div>
                    <div className='ml-[20px]'>
                        <h1 className='text-4xl text-black fontfamilyanton'>WHAT THEY SAY</h1>
                    </div>
                </div>
                <div className="h-[50px] mt-[10px]">
                    <p className='text-[#999]'>
                        Gains up your routine with our growing library of<br></br>workouts led by our world-class trainers.
                    </p>
                </div>
                <div className='h-auto w-full'>
                    <Testmoncard />
                    {/* height is auto >> 640px */}
                    {/* <Membercards /> */}
                </div>
            </div>
        </section>
    );
}

export default Testimon;

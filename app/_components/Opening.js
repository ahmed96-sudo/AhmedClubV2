import Slider1 from './Slider';
import Joinnowbtn from './Joinnowbtn'

const Opening = () => {
    return (
        <div className='flex flex-row items-center justify-center'>
            <div className='flex flex-col w-1/2'>
                <p className='flex flex-col mb-5 leading-none'>
                    <span className='text-white  text-[30px]'>Welcome to The</span> <span className='fontfamilyanton text-[86px] underline text-[#D7FB00] mb-[10px]'>MOST WANTED</span> <span className='fontfamilyanton text-[86px]'>ONLINE PERSONAL</span> <span className='fontfamilyanton text-[86px]'>TRAINING</span>
                </p>
                <Joinnowbtn />
            </div>
            <div className='flex w-1/2 flex-col'>
                <Slider1 />
            </div>
        </div>
    );
}

export default Opening;
'use client';
const Subscribe = () => {
    return (
        <form className="flex flex-row h-[70px] w-full justify-center items-center">
            <input type="text" placeholder="Enter Your Email Address" required className="h-[50px] w-[75%] pl-[20px] text-[18px] border rounded-[15px] text-black bg-white" />
            <button type="submit" className="py-2.5 px-5 text-[20px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-black hover:text-white hover:border-white w-[20%] transition-all duration-300 rounded-[50px] ml-[25px] h-[60px]">Subscribe</button>
        </form>
    )
}
export default Subscribe;
'use client'

const Joinnowbtn = () => {
    const handleclick = (e) => {
        e.preventDefault();
        location.href = "/signup"
    }
    return (
        <button onClick={handleclick} className='py-2.5 px-5 text-[15px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-white hover:text-black hover:border-white w-[130px] transition-all duration-300 rounded-[50px]'>
            Join Now &gt;
        </button>
    );
}

export default Joinnowbtn;
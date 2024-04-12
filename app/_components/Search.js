'use client';
const Search = () => {
    return (
        <form className="flex flex-row h-[80px] w-full justify-center items-center">
            <input type="text" placeholder="Search Blog" required className="h-[60px] w-[75%] pl-[20px] text-[19px] border rounded-[15px] text-black bg-white" />
            <button type="submit" className="py-2.5 px-5 text-[20px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-black hover:text-white hover:border-white w-[20%] transition-all duration-300 rounded-[50px] ml-[25px] h-[60px]">Search</button>
        </form>
    )
}
export default Search;
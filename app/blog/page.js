import "../globals.css"
import Image from 'next/image'
import Link from 'next/link'
import Search from "../_components/Search"
import Article from "../_components/Article"
import Subscribe from "../_components/Subscribe"

/* <Image
    src="/user-solid.svg"
    alt="Home Logo"
    className='w-[100px] h-[60px] mx-auto'
    width={100}
    height={60}
/> */
// #D7FB00
const Blog = () => {
    return (
        <section className="flex flex-col">
            <h1 className="m-auto font-black text-[40px] text-white mt-[20px]">Ahmed GYM Blog</h1>
            <div className="containe">
                <Search />
            </div>
            <div className="containe flex flex-col" style={{marginTop: "30px"}}>
                <div className="flex flex-row"><Article /><Article /><Article /></div>
                <div className="flex flex-row"><Article /><Article /><Article /></div>
            </div>
            <hr className='border-[#999] w-[50%] my-[15px] mx-auto'/>
            <div className="h-[50px] w-full flex justify-center items-center">
                <Link className='py-2.5 px-5 text-[18px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-black hover:text-white hover:border-white w-[150px] transition-all duration-300 rounded-[20px] text-center' href="#">Load More</Link>
            </div>
            <div className="containe" style={{margin: "30px auto 0 auto"}}>
                <h1 className="text-center text-white font-black text-[20px]">Subscribe to our Blog</h1>
                <p className="text-center text-[#999] text-[15px]">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit nesciunt error illum a explicabo, ipsam nostrum.</p>
                <Subscribe />
            </div>
            <hr className='border-[#999] containe' style={{margin: "15px auto"}}/>
        </section>
     );
}

export default Blog;
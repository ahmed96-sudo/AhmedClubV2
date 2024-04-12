// 'use client'
import '../globals.css'
import Image from 'next/image'
import Link from 'next/link'

/* <Image
    src="/user-solid.svg"
    alt="Home Logo"
    className='w-[100px] h-[60px] mx-auto'
    width={100}
    height={60}
/> */
const Signin = () => {
    /* const signin = (e) => {
        document.getElementById("signup").classList.remove("active");
        document.getElementById("signin").classList.add("active");
        document.getElementById("sin").classList.remove("hidden");
        document.getElementById("sup").classList.remove("hidden");
        document.getElementById("sin").classList.add("block");
        document.getElementById("sup").classList.add("hidden");
    }
    const signup = (e) => {
        document.getElementById("signup").classList.add("active");
        document.getElementById("signin").classList.remove("active");
        document.getElementById("sin").classList.remove("hidden");
        document.getElementById("sup").classList.remove("hidden");
        document.getElementById("sin").classList.add("hidden");
        document.getElementById("sup").classList.add("block");
    } */
    return (
        <div>
            <section className='my-[40px] mx-auto h-[600px] w-[800px]'>
                <div className='h-full w-full text-white flex flex-col justify-center'>
                    <div className='h-[100px] w-full flex flex-row justify-center items-center'>
                        <Image
                            src="/user-solid.svg"
                            alt="user Logo"
                            className='w-[100px] h-[100px] rounded-[50%] bg-white'
                            width={100}
                            height={100}
                        />
                        <p className='ml-[30px] font-bold text-[20px]'>Sign In</p>
                    </div>
                    <form className='flex flex-col h-[51%] w-full items-center'>
                        <label className='mb-[5px] mt-[20px] font-bold text-[16px] text-white'>Email</label>
                        <input type="email" className='border rounded-[50px] w-[400px] h-[45px] border-[#999] pl-[15px] font-bold text-[20px] text-black bg-white' placeholder='Email' required />
                        <label className='mb-[5px] mt-[20px] font-bold text-[16px] text-white'>Password</label>
                        <input type="password" className='border rounded-[50px] w-[400px] h-[45px] border-[#999] pl-[15px] font-bold text-[20px] text-black bg-white' placeholder='Password' required />
                        <label className='mt-[15px] font-bold text-[20px] text-white'><input type="checkbox" value="rem"/>&nbsp;&nbsp;Remember Me?</label>
                        <button className='py-2.5 px-5 text-[20px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-black hover:text-white hover:border-white w-[300px] transition-all duration-300 rounded-[50px] mt-[15px]'>Sign IN</button>
                    </form>
                    <div className='cursor-pointer pl-[10px] w-[170px] hover:text-[#9fb138] text-[15px] text-[#999] mx-auto'>Lost Your Password?</div>
                    <hr className='border-[#999] w-[50%] my-[15px] mx-auto'/>
                    <div className='h-[80px] w-full flex flex-row justify-center mb-[10px]'>
                        <Link href='https://www.apple.com' className='flex flex-row text-black justify-center items-center w-[250px] h-[60px] rounded-[50px] border border-[#D7FB00] bg-[#D7FB00] mr-[15px] hover:bg-black hover:text-white hover:border-white transition-all duration-300'>
                            <Image
                                src="/apple.svg"
                                alt="apple Logo"
                                className='w-[30px] h-[30px] mr-[15px] bg-[#D7FB00] rounded-[50%] hover:bg-white'
                                width={30}
                                height={30}
                            />
                            <p className='font-bold text-[17px]'>Login with Apple</p>
                        </Link>
                        <Link href='https://www.Google.com' className='flex text-black flex-row justify-center items-center w-[250px] h-[60px] rounded-[50px] border border-[#D7FB00] bg-[#D7FB00] hover:bg-black hover:text-white hover:border-white transition-all duration-300'>
                            <Image
                                src="/googlered.svg"
                                alt="google Logo"
                                className='w-[30px] h-[30px] mr-[15px] bg-[#D7FB00] rounded-[50%] hover:bg-white'
                                width={30}
                                height={30}
                            />
                            <p className='font-bold text-[17px]'>Login with Google</p>
                        </Link>
                    </div>
                    <Link href='/signup' className='cursor-pointer w-[320px] text-[#D7FB00] hover:text-[#9fb138] text-[17px] mx-auto'>Don&apos;t Have an Account? Sign UP Now!</Link>
                </div>
            </section>
            <hr className='border-[#999]'/>
        </div>
     );
}

export default Signin;
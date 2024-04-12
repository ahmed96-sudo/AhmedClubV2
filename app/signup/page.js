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
const Signup = () => {
    return (
        <div>
            <section className='mx-auto h-[800px] w-[800px]'>
                <div className='h-full w-full text-white flex flex-col justify-center'>
                    <div className='h-[100px] w-full flex flex-row justify-center items-center'>
                        <Image
                            src="/user-plus-solid.svg"
                            alt="Home Logo"
                            className='w-[100px] h-[100px] rounded-[50%] bg-white'
                            width={100}
                            height={100}
                        />
                        <p className='ml-[30px] font-bold text-[20px]'>Create Your Account</p>
                    </div>
                    <form className='flex flex-col h-[470px] w-full items-center'>
                        <label className='mb-[5px] mt-[20px] font-bold text-[16px] text-white'>Email</label>
                        <input type="email" className='text-black border rounded-[50px] w-[400px] h-[45px] border-[#999] pl-[15px] font-bold text-[17.5px]' required placeholder='Enter Your Email' />
                        <label className='mb-[5px] mt-[14px] font-bold text-[16px] text-white'>Name</label>
                        <input type="text" className='border text-black rounded-[50px] w-[400px] h-[45px] border-[#999] pl-[25px] font-bold text-[17.5px]' placeholder='Enter Your Name' required/>
                        <label className='mb-[5px] mt-[14px] font-bold text-[16px] text-white'>Password</label>
                        <input type="password" className='border text-black rounded-[50px] w-[400px] h-[45px] border-[#999] pl-[25px] font-bold text-[17.5px]' placeholder='Enter Your Password' required/>
                        <label className='mb-[5px] mt-[14px] font-bold text-[16px] text-white'>Confirm Password</label>
                        <input type="password" className='border text-black rounded-[50px] w-[400px] h-[45px] border-[#999] pl-[25px] font-bold text-[17.5px]' placeholder='Confirm Your Password' required/>
                        <label className='mt-[15px] font-bold text-[16px] text-white'><input type="checkbox" value="rem"/>&nbsp;&nbsp;I agree to all <Link href="/terms" className='text-[#D7FB00]'>Terms and Privacy Policy</Link></label>
                        <button className='py-2.5 px-5 text-[20px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-black hover:text-white hover:border-white w-[300px] transition-all duration-300 rounded-[50px] mt-[15px]'>Sign Up</button>
                    </form>
                    <hr className='border-[#999] w-[50%] my-[15px] mx-auto'/>
                    <div className='h-[80px] w-full flex flex-row justify-center mb-[10px]'>
                        <Link href='https://www.apple.com' className='flex flex-row text-black justify-center items-center w-[350px] h-[60px] rounded-[50px] border border-[#D7FB00] bg-[#D7FB00] mr-[15px] hover:bg-black hover:text-white hover:border-white transition-all duration-300'>
                            <Image
                                src="/apple.svg"
                                alt="apple Logo"
                                className='w-[30px] h-[30px] mr-[15px] bg-[#D7FB00] rounded-[50%] hover:bg-white'
                                width={30}
                                height={30}
                            />
                            <p className='font-bold text-[17px]'>Create Your Account with Apple</p>
                        </Link>
                        <Link href='https://www.Google.com' className='flex text-black flex-row justify-center items-center w-[350px] h-[60px] rounded-[50px] border border-[#D7FB00] bg-[#D7FB00] hover:bg-black hover:text-white hover:border-white transition-all duration-300'>
                            <Image
                                src="/googlered.svg"
                                alt="google Logo"
                                className='w-[30px] h-[30px] mr-[15px] bg-[#D7FB00] rounded-[50%] hover:bg-white'
                                width={30}
                                height={30}
                            />
                            <p className='font-bold text-[17px]'>Create Your Account with Google</p>
                        </Link>
                    </div>
                    <Link href='/signin' className='cursor-pointer w-[300px] text-[#D7FB00] hover:text-[#9fb138] text-[17px] mx-auto'>Already Have an Account? Sign IN Now!</Link>
                </div>
            </section>
            <hr className='border-[#999]'/>
        </div>
     );
}

export default Signup;
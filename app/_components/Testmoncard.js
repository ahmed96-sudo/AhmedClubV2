import Image from "next/image";
{/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            /> */}
const Testmoncard = () => {
    return (
        <div className="h-full w-full">
            <div className="h-full flex flex-row  overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbarcustom">
                <div className="w-[55%] h-auto pr-[60px] mr-[230px]">
                    <div>
                        <div className="flex flex-row mb-[20px] mt-[80px]">
                            <div className='border-l-[13px] h-[35px] border-[#D7FB00] pr-[10px] rotate-[15deg]'></div>
                            <div className='border-l-[13px] h-[35px] border-[#D7FB00] pr-[10px] rotate-[15deg]'></div>
                        </div>
                        <p className="text-black text-[25px] font-black mb-[25px]">SINCE JOINING AHMED GYM, I HAVE SEEN INCREASED<br/>STRENGTH, SIZE AND ENERGY LEVELS! THE STAFF AT GO IS<br/>KNOWLEDGEABLE AND ACCESSIBLE. THEY APPROACH<br/>FITNESS ON A LEVEL I HAVEN&apos;T EXPERIENCED AT OTHER<br/>ONLINE GYMS!</p>
                    </div>
                    <div className="flex flex-row">
                        <div>
                            <Image
                                src="/celeb1.jpg"
                                alt="Home Logo"
                                className='rounded-[50%] h-[100px] w-[100px] object-cover'
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className="flex flex-col ml-[20px] my-auto">
                            <h3 className="text-black font-extrabold">Debby Corbuzter</h3>
                            <p className="text-[#999]"><span>@uncledeb</span><br/><span>Influencer</span></p>
                        </div>
                    </div>
                </div>
                <div className="w-auto h-auto bg-[#D7FB00] pr-[20px]">
                    <div className="pl-[100px] pt-[100px]">
                        <div className="flex flex-row mb-[20px]">
                            <div className='border-l-[13px] h-[35px] border-white pr-[10px] rotate-[15deg]'></div>
                            <div className='border-l-[13px] h-[35px] border-white pr-[10px] rotate-[15deg]'></div>
                        </div>
                        <p className="text-black text-[25px] font-black mb-[25px]">SINCE JOINING AHMED GYM, I HAVE SEEN INCREASED<br/>STRENGTH, SIZE AND ENERGY LEVELS! THE STAFF AT GO IS<br/>KNOWLEDGEABLE AND ACCESSIBLE. THEY APPROACH<br/>FITNESS ON A LEVEL I HAVEN&apos;T EXPERIENCED AT OTHER<br/>ONLINE GYMS!</p>
                    </div>
                    <div className="flex flex-row pl-[100px] mb-[20px]">
                        <div>
                            <Image
                                src="/celeb2.webp"
                                alt="Home Logo"
                                className='rounded-[50%] h-[100px] w-[100px] object-cover'
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className="flex flex-col ml-[20px] my-auto">
                            <h3 className="text-black font-extrabold">Debby Corbuzter</h3>
                            <p className="text-[#999]"><span>@uncledeb</span><br/><span>Influencer</span></p>
                        </div>
                    </div>
                </div>
                <div className="w-auto h-auto bg-white pr-[20px]">
                    <div className="pl-[100px] pt-[100px]">
                        <div className="flex flex-row mb-[20px]">
                            <div className='border-l-[13px] h-[35px] border-[#D7FB00] pr-[10px] rotate-[15deg]'></div>
                            <div className='border-l-[13px] h-[35px] border-[#D7FB00] pr-[10px] rotate-[15deg]'></div>
                        </div>
                        <p className="text-black text-[25px] font-black mb-[25px]">SINCE JOINING AHMED GYM, I HAVE SEEN INCREASED<br/>STRENGTH, SIZE AND ENERGY LEVELS! THE STAFF AT GO IS<br/>KNOWLEDGEABLE AND ACCESSIBLE. THEY APPROACH<br/>FITNESS ON A LEVEL I HAVEN&apos;T EXPERIENCED AT OTHER<br/>ONLINE GYMS!</p>
                    </div>
                    <div className="flex flex-row pl-[100px] mb-[20px]">
                        <div>
                            <Image
                                src="/celeb3.webp"
                                alt="Home Logo"
                                className='rounded-[50%] h-[100px] w-[100px] object-cover'
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className="flex flex-col ml-[20px] my-auto">
                            <h3 className="text-black font-extrabold">Debby Corbuzter</h3>
                            <p className="text-[#999]"><span>@uncledeb</span><br/><span>Influencer</span></p>
                        </div>
                    </div>
                </div>
                <div className="w-auto h-auto bg-[#D7FB00] pr-[20px]">
                    <div className="pl-[100px] pt-[100px]">
                        <div className="flex flex-row mb-[20px]">
                            <div className='border-l-[13px] h-[35px] border-white pr-[10px] rotate-[15deg]'></div>
                            <div className='border-l-[13px] h-[35px] border-white pr-[10px] rotate-[15deg]'></div>
                        </div>
                        <p className="text-black text-[25px] font-black mb-[25px]">SINCE JOINING AHMED GYM, I HAVE SEEN INCREASED<br/>STRENGTH, SIZE AND ENERGY LEVELS! THE STAFF AT GO IS<br/>KNOWLEDGEABLE AND ACCESSIBLE. THEY APPROACH<br/>FITNESS ON A LEVEL I HAVEN&apos;T EXPERIENCED AT OTHER<br/>ONLINE GYMS!</p>
                    </div>
                    <div className="flex flex-row pl-[100px] mb-[20px]">
                        <div>
                            <Image
                                src="/celeb4.jpg"
                                alt="Home Logo"
                                className='rounded-[50%] h-[100px] w-[100px] object-cover'
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className="flex flex-col ml-[20px] my-auto">
                            <h3 className="text-black font-extrabold">Debby Corbuzter</h3>
                            <p className="text-[#999]"><span>@uncledeb</span><br/><span>Influencer</span></p>
                        </div>
                    </div>
                </div>
                <div className="w-auto h-auto bg-white pr-[20px]">
                    <div className="pl-[100px] pt-[100px]">
                        <div className="flex flex-row mb-[20px]">
                            <div className='border-l-[13px] h-[35px] border-[#D7FB00] pr-[10px] rotate-[15deg]'></div>
                            <div className='border-l-[13px] h-[35px] border-[#D7FB00] pr-[10px] rotate-[15deg]'></div>
                        </div>
                        <p className="text-black text-[25px] font-black mb-[25px]">SINCE JOINING AHMED GYM, I HAVE SEEN INCREASED<br/>STRENGTH, SIZE AND ENERGY LEVELS! THE STAFF AT GO IS<br/>KNOWLEDGEABLE AND ACCESSIBLE. THEY APPROACH<br/>FITNESS ON A LEVEL I HAVEN&apos;T EXPERIENCED AT OTHER<br/>ONLINE GYMS!</p>
                    </div>
                    <div className="flex flex-row pl-[100px] mb-[20px]">
                        <div>
                            <Image
                                src="/celeb5.jpeg"
                                alt="Home Logo"
                                className='rounded-[50%] h-[100px] w-[100px] object-cover'
                                width={100}
                                height={100}
                            />
                        </div>
                        <div className="flex flex-col ml-[20px] my-auto">
                            <h3 className="text-black font-extrabold">Debby Corbuzter</h3>
                            <p className="text-[#999]"><span>@uncledeb</span><br/><span>Influencer</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Testmoncard;
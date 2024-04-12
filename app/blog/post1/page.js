import "../../globals.css"
import Image from 'next/image'
import Link from 'next/link'

/* <Image
    src="/user-solid.svg"
    alt="Home Logo"
    className='w-[100px] h-[60px] mx-auto'
    width={100}
    height={60}
/> */
// #D7FB00
const Post = () => {
    return (
        <section className="flex flex-row containe">
            <div className="w-[60%]">
                <div className="h-[50px] w-full">
                    <h1 className="font-black text-[#D7FB00] text-left text-[25px]">The Most Expensive Article</h1>
                </div>
                <div className="h-[500px] w-full">
                    <Image
                        src="/opening.jpg"
                        alt="opening Logo"
                        className='w-full h-full object-cover'
                        width={500}
                        height={500}
                    />
                </div>
                <div className="flex flex-col w-full">
                    <p className="text-[16px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. In vitae tortor nulla. Aenean blandit odio vel nunc vestibulum, vitae eleifend urna dignissim. Duis maximus convallis erat blandit pulvinar. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Aliquam tincidunt est augue, sit amet porttitor quam euismod a. Mauris nec ipsum odio. Nulla ultrices velit nec est aliquet rhoncus. Morbi mattis erat a magna sagittis, a imperdiet erat rhoncus. Nunc massa augue, efficitur non sollicitudin quis, molestie at justo. Mauris venenatis et ipsum quis lobortis. Vivamus nec purus dictum, fermentum enim eu, malesuada urna. Donec quis faucibus ipsum, interdum condimentum leo. Donec sit amet vestibulum nisl. Proin velit erat, sagittis sed porttitor et, facilisis in arcu. Praesent sed justo consectetur, faucibus mauris ac, mattis risus.</p>
                    <Image
                        src="/yoga.jpg"
                        alt="opening Logo"
                        className='w-full h-full object-cover'
                        width={400}
                        height={400}
                    />
                    <p className="mt-[10px]">Nam eget lobortis justo. Nulla a ultrices lectus. Nunc lobortis est orci, rutrum blandit felis aliquam ac. Phasellus imperdiet quam erat, ac vehicula quam venenatis non. Nullam dignissim arcu tortor. Suspendisse potenti. Donec augue magna, imperdiet sit amet metus ac, finibus ultricies lectus. Duis sapien ipsum, imperdiet ac dui at, molestie porttitor nulla. Vivamus dictum lorem vitae lorem pretium blandit. Vestibulum sit amet odio diam. Duis luctus, sapien ut feugiat bibendum, enim urna suscipit dui, a convallis nunc leo eget nunc. Etiam suscipit magna ut massa facilisis, faucibus laoreet sem vehicula. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Ut ultricies suscipit viverra.</p>
                    <p className="mt-[10px]">Nullam hendrerit vestibulum tortor vel faucibus. Maecenas dignissim finibus metus id sollicitudin. Aliquam tincidunt eget enim vel bibendum. Phasellus ut elementum elit, non placerat dui. Aliquam ut odio eget eros sollicitudin aliquet in vel neque. Cras lobortis maximus elit, nec euismod elit feugiat ut. Sed scelerisque urna id dapibus efficitur. Aenean laoreet nunc sed massa dictum, et varius turpis blandit. In vel nunc dignissim, vestibulum orci sit amet, sagittis ligula. Vestibulum aliquam feugiat felis, vitae efficitur justo mattis ac. Nunc convallis orci nulla, ac bibendum lacus pretium in. Proin ut mollis odio.</p>
                    <Image
                        src="/mobility.webp"
                        alt="opening Logo"
                        className='w-full h-full object-cover'
                        width={400}
                        height={400}
                    />
                    <p className="mt-[10px]">Quisque nec lacus a turpis tincidunt varius id non sapien. Maecenas vulputate orci sed felis molestie, vitae condimentum orci placerat. Vestibulum vitae auctor enim, quis auctor odio. Pellentesque pretium vitae neque in commodo. Donec iaculis lectus id pretium elementum. Donec a erat est. Aliquam purus tortor, maximus ut magna in, fermentum lacinia sem. Donec vel rhoncus nunc. Cras porttitor libero mauris, non efficitur neque viverra sed. Ut a malesuada justo, ac convallis orci.</p>
                    <p className="mt-[10px]">Sed sed porttitor dolor. Aliquam mattis arcu lectus, vitae porta felis dictum quis. Etiam ut arcu justo. Phasellus a molestie velit, eget dictum ex. Sed dignissim sodales condimentum. Morbi eget metus ut ipsum sodales luctus ac ut mi. Nulla vitae porta augue, a dignissim diam. Nunc a fermentum ipsum, a hendrerit quam. Praesent mollis ligula nec nulla sodales, sit amet blandit mauris accumsan. Aliquam vel lacus non metus tempor suscipit. Pellentesque nec nibh eleifend massa accumsan pellentesque. Proin condimentum sed nisi quis maximus.</p>                    
                    <p className="my-[20px]">By <span className="text-[#D7FB00] font-black text-[19px]">Ahmed Saeed</span></p>
                </div>
            </div>
            <div className="w-[40%] pl-[20px]">
                <div className="w-full h-[60px] flex flex-row">
                    <p className="mr-[20px]">Share:</p>
                    <div className="flex flex-row">
                        <Link href="https://www.facebook.com">
                            <Image
                                src="/facebook.svg"
                                alt="facebook Logo"
                                className='w-[30px] h-[30px] rounded-[50%] mr-[10px] bg-[#D7FB00] hover:bg-white'
                                width={30}
                                height={30}
                            />
                        </Link>
                        <Link href="https://www.twitter.com">
                            <Image
                                src="/twitter.svg"
                                alt="twitter Logo"
                                className='w-[30px] h-[30px] rounded-[50%] mr-[10px] bg-[#D7FB00] hover:bg-white'
                                width={30}
                                height={30}
                            />
                        </Link>
                        <Link href="https://www.linkedin.com">
                            <Image
                                src="/linkedin.svg"
                                alt="linkedin Logo"
                                className='w-[30px] h-[30px] rounded-[50%] mr-[10px] bg-[#D7FB00] hover:bg-white'
                                width={30}
                                height={30}
                            />
                        </Link>
                    </div>
                </div>
                <div className="mb-[25px] mt-[10px] text-[20px] text-[#D7FB00]">More Posts</div>
                <div className="h-[250px] w-full flex flex-row">
                    <div className="w-[60%] h-full flex flex-col">
                        <div className='h-[40px] w-full flex justify-center items-center'>
                            <Link className='font-black text-white text-[18px] hover:text-[#D7FB00]' href="/blog/post1">The Most expensive Article</Link>
                        </div>
                        <div className='h-[100px] w-full'>
                            <p className='h-full w-full text-white text-[15px] text-center'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis...</p>
                        </div>
                        <div className='h-[80px] w-full flex justify-center items-center'>
                            <Link className='py-2.5 px-5 text-[18px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-black hover:text-white hover:border-white w-[150px] transition-all duration-300 rounded-[20px] text-center' href="/blog/post1">Read More</Link>
                        </div>
                    </div>
                    <div className="h-[150px] w-[40%]">
                        <Image src="/opening.jpg" alt="Home Logo" className='w-[97%] h-[97%] object-cover' width={150} height={150}/>
                    </div>
                </div>
                <div className="h-[250px] w-full flex flex-row">
                    <div className="w-[60%] h-full flex flex-col">
                        <div className='h-[40px] w-full flex justify-center items-center'>
                            <Link className='font-black text-white text-[18px] hover:text-[#D7FB00]' href="/blog/post1">The Most expensive Article</Link>
                        </div>
                        <div className='h-[100px] w-full'>
                            <p className='h-full w-full text-white text-[15px] text-center'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis...</p>
                        </div>
                        <div className='h-[80px] w-full flex justify-center items-center'>
                            <Link className='py-2.5 px-5 text-[18px] font-black text-black focus:outline-none bg-[#D7FB00] border border-[#D7FB00] hover:bg-black hover:text-white hover:border-white w-[150px] transition-all duration-300 rounded-[20px] text-center' href="/blog/post1">Read More</Link>
                        </div>
                    </div>
                    <div className="h-[150px] w-[40%]">
                        <Image src="/opening.jpg" alt="Home Logo" className='w-[97%] h-[97%] object-cover' width={150} height={150}/>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Post;
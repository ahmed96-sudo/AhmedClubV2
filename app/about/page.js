import '../globals.css'
import Image from 'next/image'
/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full h-[94%] object-cover'
                width={700}
                height={700}
            /> */

const about = () => {
    return (
        <section className="flex flex-col">
            <h1 className="m-auto font-black text-[50px] text-white mt-[40px]">About us</h1>
            <div className="containe flex flex-row-reverse" style={{height: "500px"}}>
                <div className='w-[50%] h-full flex justify-center items-center'>
                    <Image
                        src="/opening.jpg"
                        alt="Home Logo"
                        className='w-[90%] h-[84%] object-cover'
                        width={700}
                        height={700}
                    />
                </div>
                <div className='w-[50%] h-full flex justify-center items-center'>
                    <p className='w-[500px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis convallis justo volutpat non. Phasellus blandit sapien at dolor elementum viverra. Duis eget dapibus velit. Duis euismod nulla non odio efficitur accumsan. Nullam mi metus, luctus in sapien at, commodo consectetur ante. Morbi ut malesuada ligula.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis convallis justo volutpat non. Phasellus blandit sapien at dolor elementum viverra.</p>
                </div>
            </div>
            <div className='containe flex flex-row' style={{height: "500px"}}>
                <div className='w-[50%] h-full flex justify-center items-center'>
                    <Image
                        src="/yoga.jpg"
                        alt="Home Logo"
                        className='w-[90%] h-[84%] object-cover'
                        width={700}
                        height={700}
                    />
                </div>
                <div className='w-[50%] h-full flex justify-center items-center'>
                    <p className='w-[500px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis convallis justo volutpat non. Phasellus blandit sapien at dolor elementum viverra. Duis eget dapibus velit. Duis euismod nulla non odio efficitur accumsan. Nullam mi metus, luctus in sapien at, commodo consectetur ante. Morbi ut malesuada ligula.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis convallis justo volutpat non. Phasellus blandit sapien at dolor elementum viverra.</p>
                </div>
            </div>
            <div className='containe flex flex-row-reverse' style={{height: "500px"}}>
                <div className='w-[50%] h-full flex justify-center items-center'>
                    <Image
                        src="/strength-training.jpg"
                        alt="Home Logo"
                        className='w-[90%] h-[84%] object-cover'
                        width={700}
                        height={700}
                    />
                </div>
                <div className='w-[50%] h-full flex justify-center items-center'>
                    <p className='w-[500px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis convallis justo volutpat non. Phasellus blandit sapien at dolor elementum viverra. Duis eget dapibus velit. Duis euismod nulla non odio efficitur accumsan. Nullam mi metus, luctus in sapien at, commodo consectetur ante. Morbi ut malesuada ligula.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis convallis justo volutpat non. Phasellus blandit sapien at dolor elementum viverra.</p>
                </div>
            </div>
            <hr className='border-[#999]'/>
        </section>
     );
}

export default about;
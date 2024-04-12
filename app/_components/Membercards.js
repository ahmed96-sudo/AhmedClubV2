'use client'
import Image from 'next/image';
import Link from 'next/link';
{/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            /> */}
// import AliceCarousel from 'react-alice-carousel';
// import "../node_modules/react-alice-carousel/lib/alice-carousel.css";
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';
// import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
// import './style.css' ;
// import { useEffect } from 'react';

const Membercards = () => {
    const handleclickfree = (e) => {
        e.preventDefault();
        location.href = "/free"
    }
    const handleclickmost = (e) => {
        e.preventDefault();
        location.href = "/most"
    }
    const handleclickmedium = (e) => {
        e.preventDefault();
        location.href = "/medium"
    }
    return (
        <div className='flex flex-row mt-[20px]'>
            <div className='w-[350px] border-[0.5px] border-r-white border-b-white border-t-black border-l-black h-[400px] mr-auto mt-[20px]'>
                <div className='w-full h-[75%] relative'>
                    <Image
                        src="/daypass.png"
                        alt="free Logo"
                        className='w-full h-[100%]'
                        width={300}
                        height={300}
                    />
                    {/* <div className='absolute font-bold text-[40px] bottom-[15px] left-[15px] text-[#D7FB00]'>1 DAY PASS</div> */}
                </div>
                <div className='h-[25%] w-full border-l-[0.5px] border-l-white bg-white flex flex-row'>
                    <div className='w-[60%] pl-[15px] flex flex-col'><span className='text-[#999] mt-[20px] mb-[10px]'>PRICE STARTS FROM</span><span className='text-black font-bold'>FREE</span></div>
                    <div className='w-[40%] flex justify-center items-center'><button onClick={handleclickfree} className='border border-black rounded-[35px] w-[110px] h-[45px] font-bold text-black bg-white hover:border-[#D7FB00] hover:bg-[#D7FB00] hover:transition-all' href='/free'>SELECT  &gt;</button></div>
                </div>
            </div>
            <div className='w-[400px] h-[450px] m-auto border-[0.5px] border-[#D7FB00]'>
                <div className='h-[5%] bg-[#D7FB00] text-black font-bold text-center text-[13px]'>RECOMMENDED BY USERS</div>
                <div className='h-[70%] w-full relative'>
                    <Image
                        src="/monthpass.png"
                        alt="free Logo"
                        className='w-full h-[100%]'
                        width={300}
                        height={300}
                    />
                    {/* <div className='absolute font-bold text-[45px] bottom-[15px] left-[15px] text-black'>1 MONTH PASS</div> */}
                </div>
                <div className='h-[25%] w-full bg-black flex flex-row'>
                    <div className='w-[60%] pl-[15px] flex flex-col'><span className='text-[#999] mt-[20px] mb-[10px]'>PRICE STARTS FROM</span><span className='text-white text-[25px] font-extrabold'>$20.00</span></div>
                    <div className='w-[40%] flex justify-center items-center'><button onClick={handleclickmost} className='border border-[#D7FB00] rounded-[35px] w-[110px] h-[45px] font-bold text-black bg-[#D7FB00] hover:border-black hover:bg-white hover:transition-all' href='/most'>SELECT  &gt;</button></div>
                </div>
            </div>
            <div className='w-[350px] border-[0.5px] border-r-white border-b-white border-t-black border-l-black h-[400px] ml-auto mt-[20px]'>
                <div className='w-full h-[75%] relative'>
                    <Image
                        src="/weekpass.png"
                        alt="free Logo"
                        className='w-full h-[100%]'
                        width={300}
                        height={300}
                    />
                    {/* <div className='absolute font-bold text-[40px] bottom-[15px] left-[15px] text-[#D7FB00]'>1 WEEK PASS</div> */}
                </div>
                <div className='h-[25%] w-full border-l-[0.5px] border-l-white bg-white flex flex-row'>
                    <div className='w-[60%] pl-[15px] flex flex-col'><span className='text-[#999] mt-[20px] mb-[10px]'>PRICE STARTS FROM</span><span className='text-black font-bold'>$14.90</span></div>
                    <div className='w-[40%] flex justify-center items-center'><button onClick={handleclickmedium} className='border border-black rounded-[35px] w-[110px] h-[45px] font-bold text-black bg-white hover:border-[#D7FB00] hover:bg-[#D7FB00] hover:transition-all' href='/medium'>SELECT  &gt;</button></div>
                </div>
            </div>
        </div>
    );
}

export default Membercards;
{/* <AliceCarousel animationType='fadeout' infinite autoPlay autoPlayInterval={2000}>
            <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            />
            <Image
                src="/slider1.png"
                alt="slides"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            />
            <Image
                src="/slider2.png"
                alt="slides"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            />
            <Image
                src="/slider3.png"
                alt="slides"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            />
            <Image
                src="/slider4.png"
                alt="slides"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            />
            <Image
                src="/slider5.png"
                alt="slides"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            />
        </AliceCarousel> */}
        {/* <input type="range" minLength={1} maxLength={100} defaultValue={1}/> */}
        
        {/* <div className='flex items-center justify-center w-full'>
            <div className="wrapper">
                <FontAwesomeIcon id='left' className='fontawe' icon={faAngleLeft} />
                <div className="carousel">
                    <img src="/yoga.jpg" alt="img" draggable="false" />
                    <img src="/cardio.jpg" alt="img" draggable="false" />
                    <img src="/strength-training.jpg" alt="img" draggable="false" />
                    <img src="/MobilityTraining.jpg" alt="img" draggable="false" />
                    <img src="/img-1.jpg" alt="img" draggable="false" />
                    <img src="/img-2.jpg" alt="img" draggable="false" />
                    <img src="/img-3.jpg" alt="img" draggable="false" />
                    <img src="/img-4.jpg" alt="img" draggable="false" />
                    <img src="/img-5.jpg" alt="img" draggable="false" />
                </div>
                <FontAwesomeIcon id="right" className='fontawe' icon={faAngleRight} />
            </div>
        </div> */}

        /* useEffect(() => {
        const carousel = document.querySelector(".carousel"),
        firstImg = carousel.querySelectorAll("img")[0],
        arrowIcons = document.querySelectorAll(".fontawe");

        let isDragStart = false, isDragging = false, prevPageX, prevScrollLeft, positionDiff;

        const showHideIcons = () => {
            // showing and hiding prev/next icon according to carousel scroll left value
            let scrollWidth = carousel.scrollWidth - carousel.clientWidth; // getting max scrollable width
            arrowIcons[0].style.display = Math.floor(carousel.scrollLeft) == 0 ? "none" : "block";
            arrowIcons[1].style.display = (carousel.scrollLeft) == scrollWidth ? "none" : "block";
        }

        arrowIcons.forEach(icon => {
            icon.addEventListener("click", () => {
                let firstImgWidth = firstImg.clientWidth + 14; // getting first img width & adding 14 margin value
                // if clicked icon is left, reduce width value from the carousel scroll left else add to it
                carousel.scrollLeft += icon.id == "left" ? -firstImgWidth : firstImgWidth;
                setTimeout(() => showHideIcons(), 60); // calling showHideIcons after 60ms
            });
        });

        const autoSlide = () => {
            // if there is no image left to scroll then return from here
            if(Math.floor(carousel.scrollLeft) - (carousel.scrollWidth - carousel.clientWidth) > -1 || Math.floor(carousel.scrollLeft) <= 0) return;

            positionDiff = Math.abs(positionDiff); // making positionDiff value to positive
            let firstImgWidth = firstImg.clientWidth + 14;
            // getting difference value that needs to add or reduce from carousel left to take middle img center
            let valDifference = firstImgWidth - positionDiff;

            if(Math.floor(carousel.scrollLeft) > prevScrollLeft) { // if user is scrolling to the right
                return carousel.scrollLeft += positionDiff > firstImgWidth / 3 ? valDifference : -positionDiff;
            }
            // if user is scrolling to the left
            carousel.scrollLeft -= positionDiff > firstImgWidth / 3 ? valDifference : -positionDiff;
        }

        const dragStart = (e) => {
            // updatating global variables value on mouse down event
            isDragStart = true;
            prevPageX = e.pageX || e.touches[0].pageX;
            prevScrollLeft = Math.floor(carousel.scrollLeft);
        }

        const dragging = (e) => {
            // scrolling images/carousel to left according to mouse pointer
            if(!isDragStart) return;
            e.preventDefault();
            isDragging = true;
            carousel.classList.add("dragging");
            positionDiff = (e.pageX || e.touches[0].pageX) - prevPageX;
            carousel.scrollLeft = prevScrollLeft - positionDiff;
            showHideIcons();
        }

        const dragStop = () => {
            isDragStart = false;
            carousel.classList.remove("dragging");

            if(!isDragging) return;
            isDragging = false;
            autoSlide();
        }

        carousel.addEventListener("mousedown", dragStart);
        carousel.addEventListener("touchstart", dragStart);

        document.addEventListener("mousemove", dragging);
        carousel.addEventListener("touchmove", dragging);

        document.addEventListener("mouseup", dragStop);
        carousel.addEventListener("touchend", dragStop);
    }) */

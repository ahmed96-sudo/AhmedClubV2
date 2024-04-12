'use client'
import Image from 'next/image';
{/* <Image
                src="/opening.jpg"
                alt="Home Logo"
                className='w-full pr-[19%]'
                width={700}
                height={700}
            /> */}
import AliceCarousel from 'react-alice-carousel';
// import "../../node_modules/react-alice-carousel/lib/alice-carousel.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft } from '@fortawesome/free-solid-svg-icons';
import { faAngleRight } from '@fortawesome/free-solid-svg-icons';
import Link from 'next/link';
// import './style.css' ;
// import { useEffect } from 'react';

const SliderV2 = () => {
    return (
        <div className='overflow-x-auto flex mt-[20px] h-[90%] w-[1500px]'>
            <div className='w-[33.3333%] mr-[10px] hover:scale-[0.9] transition-all duration-400'>
                <div className='h-[70%]'>
                <Image
                    src="/yoga.jpg"
                    alt="memberships"
                    className='w-[400px] h-[300px]'
                    width={500}
                    height={500}
                />
                </div>
                <div className='h-[30%] pt-[10px]'>
                    <Link className='flex flex-row hover:text-[#D7FB00] hover:opacity-75 hover:transition-all' href='./yoga'><span className='font-medium text-[20px]'>YOGA</span><span className='ml-auto text-[#D7FB00] text-[20px] pr-[10px]'>&gt;</span></Link>
                    <p className='pt-[10px] text-[#999]'>Deepen your practice through <br/>traditional yoga flows with us.</p>
                </div>
            </div>
            <div className='w-[33.3333%] mx-[20px] hover:scale-[0.9] transition-all duration-400'>
                <div className='h-[70%]'>
                <Image
                    src="/cardioo.jpg"
                    alt="memberships"
                    className='w-[400px] h-[300px]'
                    width={500}
                    height={500}
                />
                </div>
                <div className='h-[30%] pt-[10px]'>
                    <Link className='flex flex-row hover:text-[#D7FB00] hover:opacity-75 hover:transition-all' href='./cardio'><span className='font-medium text-[20px]'>CARDIO AND HIT</span><span className='ml-auto text-[#D7FB00] text-[20px] pr-[10px]'>&gt;</span></Link>
                    <p className='pt-[10px] text-[#999]'>Deepen your practice through <br/>traditional yoga flows with us.</p>
                </div>
            </div>
            <div className='w-[33.3333%] mx-[20px] hover:scale-[0.9] transition-all duration-400'>
                <div className='h-[70%]'>
                <Image
                    src="/strength-training.jpg"
                    alt="memberships"
                    className='w-[400px] h-[300px]'
                    width={500}
                    height={500}
                />
                </div>
                <div className='h-[30%] pt-[10px] mx-[10px]'>
                    <Link className='flex flex-row hover:text-[#D7FB00] hover:opacity-75 hover:transition-all' href='./strength'><span className='font-medium text-[20px]'>STRENGTH TRAINING</span><span className='ml-auto text-[#D7FB00] text-[20px] pr-[10px]'>&gt;</span></Link>
                    <p className='pt-[10px] text-[#999]'>Deepen your practice through <br/>traditional yoga flows with us.</p>
                </div>
            </div>
            <div className='w-[33.3333%] mx-[20px] hover:scale-[0.9] transition-all duration-400'>
                <div className='h-[70%]'>
                <Image
                    src="/mobility.webp"
                    alt="memberships"
                    className='w-[400px] h-[300px]'
                    width={500}
                    height={500}
                />
                </div>
                <div className='h-[30%] pt-[10px]'>
                    <Link className='flex flex-row hover:text-[#D7FB00] hover:opacity-75 hover:transition-all' href='./mobility'><span className='font-medium text-[20px]'>MOBILITY TRAINING</span><span className='ml-auto text-[#D7FB00] text-[20px] pr-[10px]'>&gt;</span></Link>
                    <p className='pt-[10px] text-[#999]'>Deepen your practice through <br/>traditional yoga flows with us.</p>
                </div>
            </div>
        </div>
    );
}

export default SliderV2;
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

// import Marquee from "../../node_modules/react-fast-marquee";
import Marquee from "react-fast-marquee";
const Marque = () => {
    return (
        <div className='w-full whitespace-nowrap mt-[40px]'>
      <Marquee pauseOnHover='True' className="h-[50px] font-semibold text-lg bg-[#D7FB00] text-black ">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis dapibus ex eu orci blandit condimentum. Nullam consectetur eros erat, quis convallis justo volutpat non. Phasellus blandit sapien at dolor elementum viverra. Duis eget dapibus velit. Duis euismod nulla non odio efficitur accumsan. Nullam mi metus, luctus in sapien at, commodo consectetur ante. Morbi ut malesuada ligula.
      </Marquee>
    </div>
  );
}

export default Marque;
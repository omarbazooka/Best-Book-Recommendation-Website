import star from '../assets/star.png'
import whiteStar from '../assets/white-star.png'
import search from '../assets/search.png'
import heart from '../assets/heart.png'
import hero1 from '../assets/hero-1.jpg'
import hero2 from '../assets/hero-2.jpg'
import hero3 from '../assets/hero-3.jpg'
import hero5 from '../assets/hero-5.jpg'
import hero6 from '../assets/hero-6.jpg'
import hero7 from '../assets/hero-7.jpg'
import '../index.css'

const Hero = () => {
  return (
    <div className=" relative flex flex-col items-center justify-center h-[760px] hero">
        <div className="absolute w-full top-[40%]">
            <img src={hero1} alt="" className="absolute left-[18%] -top-10 w-40 opacity-40 rounded-md hover:opacity-90 transition-all duration-200 max-xl:w-32 max-md:hidden rotate-[-2deg] hover:-translate-y-2 hover:scale-101 blur-[0.7px] hover:blur-0"/>
            <img src={hero2} alt="" className="absolute left-[22%] bottom-14 w-32 opacity-20 rounded-md hover:opacity-90 transition-all duration-200 max-xl:w-24 max-md:hidden rotate-[3deg] hover:-translate-y-2 hover:scale-101 blur-[3px] hover:blur-0"/>
            <img src={hero3} alt="" className="absolute left-[25%] top-56 w-32 opacity-20 rounded-md hover:opacity-90 transition-all duration-200 max-xl:w-24 max-xl:top-44 max-md:hidden rotate-[-8deg] hover:-translate-y-2 hover:scale-101 blur-[1px] hover:blur-0"/>
        </div>
        <div className="absolute w-full top-[40%]">
            <img src={hero5} alt="" className="absolute right-[20%] -top-10 w-40 opacity-40 rounded-md hover:opacity-90 transition-all duration-200 max-md:hidden rotate-[-6deg] hover:-translate-y-2 hover:scale-101 hover:blur-0 blur-[1px]"/>
            <img src={hero6} alt="" className="absolute right-[23%] bottom-14 w-32 opacity-40 rounded-md hover:opacity-90 transition-all duration-200 max-lg:w-24 max-md:hidden rotate-[2deg] hover:-translate-y-2 hover:scale-101 hover:blur-0 blur-[2px]"/>
            <img src={hero7} alt="" className="absolute right-[26%] top-52 w-24 opacity-40 rounded-md hover:opacity-90 transition-all duration-200 max-lg:w-20 max-md:hidden rotate-[8deg] hover:-translate-y-2 hover:scale-101 hover:blur-0 blur-[3px]"/>
            
        </div>
      <div className="flex w-full justify-center items-center my-4">
        <div className="flex items-center bg-color-1 h-[30px] w-[150px] rounded-full justify-center">
            <p className="text-color-4 text-[17px]">AI Powered</p>
            <img src={star} alt="Star" className="w-[21px] ml-1"/>
        </div>
      </div> 
      <div className="flex flex-col justify-center items-center h-52 h-[340px] mb-7">
        <h2 className="text-[95px]/[85px] font-medium  text-center w-[400px] max-lg:text-[75px]/[70px] max-lg:w-[350px] max-sm:text-[68px]/[67px]">Discover Books You’ll <span className="bg-gradient-to-r from-color-1 to-color-6 bg-clip-text text-transparent relative">
            Love
            <img src={heart} alt="Heart" className="absolute w-14 rotate-[25deg] right-[-23.5%] top-[32%] max-lg:w-11" />
            </span>
        </h2>
      </div>
      <div>
        {/* <div className="bg-color-3/20 w-[770px] h-[48px] flex items-center justify-between px-4 rounded-full  mt-6">
            <input type="text" placeholder='Stop searching. Start discovering.' className="bg-transparent text-color-2 placeholder:text-color-2 placeholder:font-thin placeholder:text-[15px] flex flex-1 placeholder:opacity-80 text-[15px]"/>
            <div className="h-[34px] bg-color-1 w-[35px] rounded-full flex justify-center items-center ">
                <img src={search} className="w-[17px]" alt="Search" />
            </div>
        </div> */}
      </div>
      <div className="bg">
        <a href="#" className="w-[150px] flex justify-center items-center h-[40px] rounded-full  transition-all duration-200 text-[17px] max-sm:text-[13px] max-sm:w-[90px] bg-gradient-to-r from-color-5 to-color-6 shadow-lg hover:shadow-color-3/25 ">
        Discover More</a>
      </div>
      {/* <div class="-z-10 absolute h-full w-full"><div class="-z-10 absolute left-[-32%] right-0 top-[40%] h-[1100px] w-[1100px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(247,218,68,0.12),rgba(255,255,255,0))]"></div></div> */}
      <div class="-z-10 absolute h-full w-full "><div class="-z-10 absolute h-full w-full bg-[radial-gradient(#e5e7eb_0.2px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_10%,transparent_80%)]"></div></div>
    </div>
  )
}

export default Hero

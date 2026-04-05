import { useLocation } from 'react-router-dom'
import { useEffect, useState } from "react";
import arrowUpLeft from '../assets/arrow-up-right.svg'
import brainLogoWhite from '../assets/brain-logo-white.png'
import {navigation} from '../constants'
import '../index.css'

function Header(){
    const location = useLocation();

    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`z-50 fixed top-0 right-0 left-0 flex justify-between h-[80px] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b-[0.5px] border-color-7/15 border-solid transition-all duration-300 ${
        scrolled 
            ? 'bg-black/60 backdrop-blur-xl' 
            : 'bg-transparent'}`}>
            <div className="flex items-center w-[250px]">
                <img src={brainLogoWhite} alt="" className="w-[135px] max-sm:w-[130px]"/>
            </div>
            <nav className="flex justify-center items-center flex-1 h-full max-md:hidden mx-2">
                <ul className="w-[360px] h-[48px] flex justify-around items-center rounded-full py-[3px] max-lg:w-[340px]">
                    {navigation.map((item) => (
                        <a key={item.id} href={item.url} className={`hover:bg-color-3/[17%] 
                        transition-all duration-200 
                        flex justify-center items-center rounded-full w-full m-1 h-full text-[1rem] hover:text-color-1
                        ${item.url === location.hash 
                            ? 'bg-color-3/15 text-color-1' 
                            : 'bg-transparent text-color-7'}
                        `}>
                            {item.title}
                        </a>
                    ))}
                </ul>
            </nav>
            <div className="w-[250px] flex justify-end items-center">
                <a href="#" className="w-[80px] text-[1rem] h-[40px] flex items-center justify-center max-sm:text-[14px] max-sm:w-[70px] text-color-1/85 hover:text-color-1 transition-all duration-200 ">Log In</a>
                <a href="#" className="w-[110px] flex justify-center items-center h-[40px] rounded-full  transition-all duration-200 text-[1rem] max-sm:text-[13px] max-sm:w-[90px] bg-color-3/[17%] hover:bg-color-3/[20%] shadow-lg hover:shadow-color-1/10">
                    <img src={arrowUpLeft} alt="Arrow Up Left" className="w-3 mr-2"/>
                    Sign In</a>
            </div>
        </header>
    )
}

export default Header;
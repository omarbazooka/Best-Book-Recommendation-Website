import { useLocation } from 'react-router-dom'
import arrowUpLeft from '../assets/arrow-up-right.svg'
import brainLogoWhite from '../assets/brain-logo-white.png'
import {navigation} from '../constants'
import '../index.css'

function Header(){
    const location = useLocation();
    return (
        <header className="flex justify-between h-[85px] px-[70px] max-md:px-[25px] ">
            <div className="flex items-center w-[250px]">
                <img src={brainLogoWhite} alt="" className="w-[160px] max-sm:w-[130px]"/>
            </div>
            <nav className="flex justify-center items-center flex-1 h-full max-lg:hidden">
                <ul className="w-[480px] h-[48px] flex justify-around items-center bg-color-3/[17%] rounded-full py-[3px] max-lg:w-[400px]">
                    {navigation.map((item) => (
                        <a key={item.id} href={item.url} className={`hover:bg-color-3/[17%] transition-all duration-200 flex justify-center items-center rounded-full w-full m-1 h-full text-[17px]
                        ${item.url === location.hash ? 'bg-color-3/15' : 'bg-transparent' }
                        `}>
                            {item.title}
                        </a>
                    ))}
                </ul>
            </nav>
            <div className="w-[250px] flex justify-end items-center">
                <a href="#" className="w-[80px] text-[17px] h-[40px] flex items-center justify-center max-sm:text-[14px] max-sm:w-[70px]">Log In</a>
                <a href="#" className="w-[110px] flex justify-center items-center h-[40px] rounded-full  transition-all duration-200 text-[17px] max-sm:text-[13px] max-sm:w-[90px] bg-gradient-to-r from-color-5 to-color-6 shadow-lg hover:shadow-color-3/25 ">
                    <img src={arrowUpLeft} alt="Arrow Up Left" className="w-3 mr-2"/>
                    Sign In</a>
            </div>
        </header>
    )
}

export default Header;
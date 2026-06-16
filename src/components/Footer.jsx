import React from 'react';
import WebBanner from "../assets/webbaner.jpg";
import FooterLogo from "../assets/logo.png";
import { FaInstagram, FaFacebook, FaLinkedin, FaLocationArrow, FaMobileAlt } from "react-icons/fa"

const BannerStyle = {
    backgroundImage: `url(${WebBanner})`,
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    width: "100%",
    height: "100%",
};

const FooterLinks = [
    { id: 1, category: "home", link: "/#" },
    { id: 2, category: "about", link: "/about" },
    { id: 3, category: "contact", link: "/contact" },
    { id: 4, category: "blog", link: "/blog" }
];



const Footer = () => {
    return (
        <div className='text-white mb-20 capitalize' style={BannerStyle} data-aos="fade-up">
            <div className='container mx-auto px-4'>
                <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 py-12 pt-5 '>

                    {/* Column 1: Company Details */}
                    <div className='py-8 px-4'>
                        <a href="#" className="logo flex items-center gap-2 font-noto mb-4">
                            <img src={FooterLogo} alt="Logo" className="w-12" />
                            <p className="text-2xl sm:text-3xl font-semibold">
                                <span className="text-orange-500 font-extrabold capitalize font-logoster">s</span>
                                hop
                                <span className="text-green-500 font-extrabold capitalize font-logoster">y</span>
                            </p>
                        </a>
                        <p className='text-sm text-green-300 leading-relaxed '>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus provident minus rem, est perferendis aliquam!
                        </p>
                    </div>

                    {/* Column 2: Important Links */}
                    <div className='py-8 px-4 font-noto'>
                        <h1 className='sm:text-2xl text-xl font-bold mb-4 text-left'>Important Links</h1>
                        <ul className='flex flex-col gap-3 '>
                            {FooterLinks.map((data) => (
                                <li key={data.id} className='cursor-pointer text-green-300   hover:text-orange-500 hover:translate-x-1 duration-300 transition-all'>
                                    <a href={data.link}>{data.category}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Column 3: Important Links */}
                    <div className='py-8 px-4 font-noto'>
                        <h1 className='sm:text-2xl text-xl font-bold mb-4 text-left'>Links</h1>
                        <ul className='flex flex-col gap-3'>
                            {FooterLinks.map((data) => (
                                <li key={data.id} className='cursor-pointer text-green-300 hover:text-orange-500 hover:translate-x-1 duration-300 transition-all'>
                                    <a href={data.link}>{data.category}</a>
                                </li>
                            ))}
                        </ul>
                 
                    </div>
                           {/* social links */}
                    <div className='flex flex-col gap-4'>
                        <div className='flex  gap-3 items-center mt-8'>
                            <a href="#"><FaInstagram className="text-3xl text-red-400" /></a>
                            <a href="#"><FaFacebook className="text-3xl text-blue-500" /></a>
                            <a href="#"><FaLinkedin className="text-3xl text-blue-700" /></a>
                            
                            </div>
                            <div className='flex items-center gap-3'>
                                <a href="#"><FaLocationArrow className="text-3xl text-red-600" /></a>
                                <p>Jeddah, Kingdom Saudi Arabia</p>
                            </div>
                             <div className='flex items-center gap-3'>
                                <a href="#"><FaMobileAlt className="text-3xl text-primary" /></a>
                                <p>+966 559543099</p>
                            </div>
                    </div>
                    




                </div>
            </div>
        </div>
    );
};

export default Footer;

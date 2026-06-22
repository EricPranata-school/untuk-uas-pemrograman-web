import './style.css';
import { Link } from "react-router-dom";
const Homesss = () => {
    return(
        <>  
            <div className='body'>
                <div className="maindiv">

                    <div className="satu">

                        <div className="dua">
                            <Link to={"/moist"} className="empat">
                                <div className="logo-wrapper">
                                    <svg viewBox="0 0 100 100">
                                        <defs>
                                            <linearGradient id="kangkungGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                                <stop offset="0%" style={{stopColor:"#a2d949", stopOpacity:"1"}}></stop>
                                                <stop offset="50%" style={{stopColor:"#5c7e1e", stopOpacity:"1"}}></stop>
                                                <stop offset="100%" style={{stopColor:"#223003", stopOpacity:"1"}}></stop>
                                            </linearGradient>
                                            <linearGradient id="waterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" style={{stopColor:"#ffffff", stopOpacity:"1"}}></stop>
                                                <stop offset="30%" style={{stopColor:"#fff3e3", stopOpacity:"1"}}></stop>
                                                <stop offset="100%" style={{stopColor:"#df9b43", stopOpacity:"1"}}></stop>
                                            </linearGradient>
                                            <linearGradient id="tanahGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" style={{stopColor:"#2d1402", stopOpacity:"1"}}></stop>
                                                <stop offset="50%" style={{stopColor:"#4a2407", stopOpacity:"1"}}></stop>
                                                <stop offset="100%" style={{stopColor:"#2d1402", stopOpacity:"1"}}></stop>
                                            </linearGradient>
                                        </defs>
                                        <path className="tanah" d="M 15 90 Q 50 84 85 90 Q 50 94 15 90 Z"></path>
                                        <path className="batang-daun" d="M 50 88 Q 48 60 50 30"></path>
                                        <path className="daun-kangkung" d="M 48 65 C 25 60, 20 45, 30 40 C 42 38, 46 55, 48 65 Z"></path>
                                        <path className="batang-daun" d="M 50 80 Q 55 68 62 52"></path>
                                        <path className="daun-kangkung" d="M 54 60 C 75 55, 80 40, 70 35 C 58 33, 56 50, 54 60 Z"></path>
                                        <path className="daun-kangkung" d="M 50 35 C 32 30, 42 10, 50 5 C 58 10, 68 30, 50 35 Z"></path>
                                        <circle className="tetesan-air" cx="0" cy="0" r="3.5"></circle>
                                        <g className="lebah-lucu">
                                            <ellipse cx="65" cy="28" rx="3.5" ry="2.5" fill="#f5c542"></ellipse>
                                            <line x1="62.5" y1="27" x2="62.5" y2="29" stroke="#2a2a2a" strokeWidth="0.8"></line>
                                            <line x1="65" y1="26.5" x2="65" y2="29.5" stroke="#2a2a2a" strokeWidth="0.8"></line>
                                            <line x1="67.5" y1="27" x2="67.5" y2="29" stroke="#2a2a2a" strokeWidth="0.8"></line>
                                            <circle cx="61.5" cy="27.5" r="1.8" fill="#2a2a2a"></circle>
                                            <circle cx="60.8" cy="27" r="0.5" fill="white"></circle>
                                            <circle cx="61" cy="27" r="0.2" fill="#2a2a2a"></circle>
                                            <ellipse cx="66" cy="24" rx="3" ry="1.8" fill="white" opacity="0.6" transform="rotate(-25,66,24)"></ellipse>
                                            <ellipse cx="68" cy="25" rx="2.5" ry="1.5" fill="white" opacity="0.5" transform="rotate(-15,68,25)"></ellipse>
                                            <line x1="69.5" y1="28" x2="71" y2="28.5" stroke="#d4a017" strokeWidth="0.5"></line>
                                        </g>
                                    </svg>
                                </div>
                                <div className="text-wrapper">moist</div>
                            </Link>
                        </div>
                        
                        <div className="dua">
                            <Link to={"/statistic"} className="empat">
                                <div className="logo-wrapper">
                                    <svg viewBox="0 0 100 100">
                                        <defs>
                                            <linearGradient id="honeyGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                                                <stop offset="0%" style={{stopColor:"#df9b43", stopOpacity:"1"}}></stop>
                                                <stop offset="60%" style={{stopColor:"#f5c542", stopOpacity:"1"}}></stop>
                                                <stop offset="100%" style={{stopColor:"#ffffff", stopOpacity:"1"}}></stop>
                                            </linearGradient>
                                        </defs>
                                        <line className="grid-line" x1="25" y1="55" x2="85" y2="55"></line>
                                        <line className="grid-line" x1="25" y1="35" x2="85" y2="35"></line>
                                        <line className="grid-line" x1="42" y1="20" x2="42" y2="80"></line>
                                        <line className="grid-line" x1="58" y1="20" x2="58" y2="80"></line>
                                        <line className="axis" x1="25" y1="15" x2="25" y2="80"></line> 
                                        <line className="axis" x1="20" y1="75" x2="85" y2="75"></line> 
                                        <path d="M 22 18 L 25 12 L 28 18" fill="none" stroke="#7fa829" strokeWidth="2" strokeLinecap="round"></path>
                                        <path d="M 82 72 L 88 75 L 82 78" fill="none" stroke="#7fa829" strokeWidth="2" strokeLinecap="round"></path>
                                        <path className="stat-line" pathLength="100" d="M 25 75 L 42 42 L 58 68 L 82 22"></path>
                                        <circle className="stat-pin" cx="0" cy="0" r="3"></circle>
                                    </svg>
                                </div>
                                <div className="text-wrapper">statistics</div>
                            </Link>
                        </div>
                        
                    </div>
                    
                </div>
            </div>
        </>
    )
}

export default Homesss;
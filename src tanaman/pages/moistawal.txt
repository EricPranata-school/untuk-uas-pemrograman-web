import { data, Link } from "react-router-dom"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
  ReferenceLine,
} from "recharts"
import { useState, useEffect, useEffectEvent, useRef } from "react"
import { Box } from "@chakra-ui/react"
import { map } from "framer-motion/client"
import { TbBackground } from "react-icons/tb"
import { interval } from "date-fns"
const Moistpage = () => {
    const API_URL = "192.168.100.7";
    const [siram,setsiram] = useState(0)
    const [trigger,settrigger] = useState(false)
    const [trigger2,settrigger2] = useState(0)
    const [triggersiram,settriggersiram] = useState(0)
    const [modepenyiraman,setmodepenyiraman] = useState("TE")
    // const [reqtrigger,setreqtrigger] = useState(0)
    let ambildata=true
    const intervalRef = useRef(null)

    const [treshold,settreshold] = useState(0)
    const [terakhirsiram,setterakhirsiram] = useState(0)
    const [kelembapan,setkelembapan] = useState(99)
    const [delay,setdelay] = useState(0)
    const [duration,setduration] = useState(0)
    const [tresholddelay,settresholddelay] = useState(5000)
    
    const [nunggulepas,setnunggulepas] = useState(false)
    const waktu1 = useRef(0)
    
    const [wait,setwait]=useState(0)
    const [cati,setcati] =useState(4000)
    const [request,setrequest]=useState(false)

    const [render,setrender] = useState(0)


    function sendreq(dataduration, datadelay, datasender) {
        if (render<1){
            return
        }
        fetch(`http://${API_URL}/request.php`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                treshold: treshold,
                duration: dataduration,
                delay: datadelay,
                selesai: 0,
                sender: datasender
            })
        })
        .then(res => res.text())
        .then(data => console.log(data))
        .catch(err => console.error(err))
        console.log({                
            waktu: formatDate(Date()),
            treshold: treshold,
            duration: dataduration,
            delay: datadelay,
            sender: datasender
        })
    }


    function tunggu(ms) {
        return new Promise(resolve => setTimeout(resolve, ms*1000));
    }

    async function cek() {
        console.log(kelembapan, " < " ,treshold)
        console.log(Number(kelembapan) < Number(treshold))
        if (Number(kelembapan) < Number(treshold)) {

            sendreq(duration, delay, "TW")

            setrequest(() => true)
            await tunggu (delay)
            setsiram(1)
            await tunggu (duration)
            setsiram(0)
            
            // tunggu peroses kirim terima data antar arduino
            // await tunggu ((2*cati)+1)
            await tunggu (tresholddelay)
            console.log(((2*cati)/1000)+1)
            // setreqtrigger(prev => !prev)
            setrequest(() => false)

            // rush mode
        }else {
            setsiram(0)
        }
    } 

    const formatDate = (date) => {
        const d = new Date(date)

        const year = d.getFullYear()
        const month = String(d.getMonth() + 1).padStart(2, "0")
        const day = String(d.getDate()).padStart(2, "0")
        
        const hour = String(d.getHours()).padStart(2, "0")
        const minute = String(d.getMinutes()).padStart(2, "0")
        const second = String(d.getSeconds()).padStart(2, "0")

        return `${year}-${month}-${day} ${hour}:${minute}:${second}`
    }

    useEffect(()=>{


        fetch(`http://${API_URL}/getload.php?`)
        .then(res => res.json())
        .then(data => {
            settreshold(data.nilai_ambang)
            setdelay(data.tunggu)
            setduration(data.durasi)
            setmodepenyiraman(data.mode)
            settresholddelay((data.putaran/1000)*8)
            })
            
        },[])

    useEffect(()=>{
        if (ambildata===true){
            // console.log(ambildata)
            intervalRef.current = setInterval(() => {
                settrigger2(prev => !prev)
            }, cati)
            return () => clearInterval(intervalRef.current)
        }
    },[])
    
    useEffect(()=>{


        fetch(`http://${API_URL}/getlast.php?`)
        .then(res => res.json())
        .then(data => {
        if(data != undefined && data.length != 0 && data[0] !=undefined){
            setterakhirsiram(()=>data[0].time)
        }                    
        })
        fetch(`http://${API_URL}/getkelembapan.php?`)
        .then(res => res.json())
        .then(data => {
        if(data != undefined && data.length != 0 && data[0] !=undefined){
            setkelembapan(()=>data[0].kelembapan)
        }                
        })

        // console.log(kelembapan < treshold)
        if (modepenyiraman == "TW"){
            console.log("nunggu siram : ", request )
            if (request==false && kelembapan<treshold){
                // console.log(kelembapan, " < " ,treshold)
                cek()
            }
        }
    },[trigger2])

    useEffect(()=>{
        if (triggersiram==1){
            waktu1.current = (Date.now());
            setnunggulepas(true)
        }
        if (nunggulepas){
            sendreq((Date.now() - waktu1.current)/1000, 0, "BT")
            setnunggulepas(false)
        }
    }, [triggersiram])

    useEffect(() => {
        if (render<1){
            setrender(render+1)
            return
        }



        fetch(`http://${API_URL}/update.php`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                waktu:formatDate(Date()),
                treshold:treshold,
                duration:duration,
                delay:delay,
                mode:modepenyiraman,
            })
        })
        .then(res => res.text())
        .then(data => data);






    //     console.log({
    //             waktu:formatDate(Date()),
    //             treshold:treshold,
    //             duration:duration,
    //             delay:delay,
    // })
    }, [trigger, siram])


    // untuk ngatur catch data, cuz we need to do some update as well :v


    return (
        <>
            <div className="body">
                <div className="maindiv">
                    <div className="header">
                        <div className="setengah">
                            <Link to={"/"} className="back">
                                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                        <linearGradient id="roofGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" style={{stopColor:"#ff8c42"}}/>
                                            <stop offset="100%" style={{stopColor:"#d46b1e"}}/>
                                        </linearGradient>
                                        <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" style={{stopColor:"#f5e6d3"}}/>
                                            <stop offset="100%" style={{stopColor:"#e8d5b7"}}/>
                                        </linearGradient>
                                    </defs>
                                    
                                    {/* atap rumah */}
                                    <path d="M3 10L12 3L21 10" stroke="url(#roofGrad)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="url(#roofGrad)"/>
                                    {/* <!-- badan rumah --> */}
                                    <rect x="5" y="10" width="14" height="11" rx="1" fill="url(#wallGrad)" stroke="#c4a66a" strokeWidth="1.2"/>
                                    {/* <!-- pintu masok --> */}
                                    <rect x="10" y="14" width="4" height="7" rx="0.8" fill="#8B5E3C" stroke="#6d461f" strokeWidth="0.8"/>
                                    {/* <!-- gagang pintu --> */}
                                    <circle cx="12.8" cy="17.5" r="0.5" fill="#f5c542"/>
                                    {/* <!-- jendela kiri --> */}
                                    <rect x="6.5" y="12" width="2.5" height="2.5" rx="0.4" fill="#87CEEB" stroke="#c4a66a" strokeWidth="0.8"/>
                                    <line x1="7.75" y1="12" x2="7.75" y2="14.5" stroke="#c4a66a" strokeWidth="0.5"/>
                                    <line x1="6.5" y1="13.25" x2="9" y2="13.25" stroke="#c4a66a" strokeWidth="0.5"/>
                                    {/* <!-- jendela --> */}
                                    <rect x="15" y="12" width="2.5" height="2.5" rx="0.4" fill="#87CEEB" stroke="#c4a66a" strokeWidth="0.8"/>
                                    <line x1="16.25" y1="12" x2="16.25" y2="14.5" stroke="#c4a66a" strokeWidth="0.5"/>
                                    <line x1="15" y1="13.25" x2="17.5" y2="13.25" stroke="#c4a66a" strokeWidth="0.5"/>
                                    {/* <!-- asapnye furnance --> */}
                                    <circle cx="18" cy="6" r="1" fill="#b0b0b0" opacity="0.5"/>
                                    <circle cx="19.5" cy="4.5" r="0.8" fill="#b0b0b0" opacity="0.3"/>
                                    {/* <!-- furnance --> */}
                                    <rect x="17" y="5" width="2.5" height="4" rx="0.5" fill="#a0522d" stroke="#8B4513" strokeWidth="0.8"/>
                                </svg>
                            </Link>
                        </div>
                        <div className="setengah">
                        </div>
                    </div>
                    <div className="seconddiv">
                        <div className="kiri">
                            <button className={`tombol ${(modepenyiraman=="BT") ? "" : "mati"} siram-btn ${(siram==1) ? "active" : ""}`}
                                onMouseDown={() => {
                                    if (modepenyiraman=="BT"){
                                        setsiram(1);settriggersiram(1);settrigger(!trigger)}
                                    }
                                    
                                }
                                onMouseUp={() => {
                                    if (modepenyiraman=="BT"){
                                        setsiram(0);settriggersiram(0);settrigger(!trigger)}
                                    }
                                    
                                }
                                onMouseLeave={() => {
                                    if (modepenyiraman=="BT"){
                                        setsiram(0);settriggersiram(0);settrigger(!trigger)}
                                    }
                                    
                                } // penting biar gak nyangkut
                                onTouchStart={() => {
                                    if (modepenyiraman=="BT"){
                                        setsiram(1);settriggersiram(1);settrigger(!trigger)}
                                    }
                                    
                                }
                                onTouchEnd={() => {
                                    if (modepenyiraman=="BT"){
                                        setsiram(0);settriggersiram(0);settrigger(!trigger)}
                                    }
                                    
                                }
                            >
                                <div className="siram-logo-wrapper">
                                    <svg viewBox="0 0 100 100" className="siram-svg">
                                        <defs>
                                            <linearGradient id="nozzleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" style={{stopColor:"#ffffff"}}/>
                                                <stop offset="30%" style={{stopColor:"#f5c542"}}/>
                                                <stop offset="70%" style={{stopColor:"#df9b43"}}/>
                                                <stop offset="100%" style={{stopColor:"#7a4f14"}}/>
                                            </linearGradient>
                                            
                                            <linearGradient id="airGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" style={{stopColor:"#ffffff", stopOpacity:"1"}}/>
                                                <stop offset="50%" style={{stopColor:"#87CEEB", stopOpacity:"0.8"}}/>
                                                <stop offset="100%" style={{stopColor:"#2196F3", stopOpacity:"0"}}/>
                                            </linearGradient>
                                        </defs>

                                        <path className="selang-body" d="M 22 72 C 12 62, 14 42, 28 36 C 42 30, 48 44, 44 58" fill="none" stroke="#223003" strokeWidth="8" strokeLinecap="round"/>
                                        
                                        <g className="nozzle-group">
                                            <circle cx="33" cy="67" r="6" fill="#df9b43"/>
                                            <path d="M 33 67 L 45 52" stroke="url(#nozzleGrad)" strokeWidth="11" strokeLinecap="round"/>
                                            <path className="pelatuk" d="M 32 60 Q 38 52 41 53" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round"/>
                                            <path d="M 40 49 L 58 35" stroke="url(#nozzleGrad)" strokeWidth="15" strokeLinecap="round"/>
                                            <line x1="55" y1="34" x2="60" y2="40" stroke="#223003" strokeWidth="4.5"/>
                                        </g>

                                        <g className="stream-group">
                                            <path d="M 59 36 Q 74 20 92 14" fill="none" stroke="url(#airGrad)" strokeWidth="6" strokeLinecap="round" className="air-stream s1"/>
                                            <path d="M 59 36 Q 78 36 96 36" fill="none" stroke="url(#airGrad)" strokeWidth="7" strokeLinecap="round" className="air-stream s2"/>
                                            <path d="M 59 36 Q 74 52 92 58" fill="none" stroke="url(#airGrad)" strokeWidth="6" strokeLinecap="round" className="air-stream s3"/>
                                        </g>

                                        <g className="splash-particles">
                                            <circle cx="68" cy="26" r="2.5" className="partikel p1"/>
                                            <circle cx="75" cy="36" r="3" className="partikel p2"/>
                                            <circle cx="70" cy="46" r="2" className="partikel p3"/>
                                            <circle cx="85" cy="22" r="2" className="partikel p4"/>
                                            <circle cx="88" cy="48" r="2.5" className="partikel p5"/>
                                        </g>
                                    </svg>
                                </div>
                                <span className="siram-text">SIRAM</span>
                            </button>
                            <button className="tombol">
                                <span className="siram-text">
                                    DURASI
                                    <br></br>
                                        <input type="number" placeholder={duration} className="inputdedu"
                                            onChange={(e)=> setduration(e.target.value)}
                                            onBlur={() => settrigger(!trigger)}
                                            onKeyDown={(e) => {
                                            if (["e", "E", "+", "-", ".",","].includes(e.key)) {
                                            e.preventDefault();
                                            }}}
                                        />
                                    {/* {duration} */}

                                    {/* LAST = {terakhirsiram} */}
                                </span>
                            </button>
                            <button className="tombol">
                                <span className="siram-text">
                                    DELAY
                                    <br></br>
                                        <input type="number" placeholder={delay} className="inputdedu"
                                            onChange={(e)=> setdelay(e.target.value)}
                                            onBlur={() => settrigger(!trigger)}
                                            onKeyDown={(e) => {
                                            if (["e", "E", "+", "-", ".",","].includes(e.key)) {
                                            e.preventDefault();
                                            }}}
                                        />
                                    {/* {delay} */}

                                    {/* LAST = {terakhirsiram} */}
                                </span>
                            </button>






                            <button className="tombol"
                                onMouseDown={() => {
                                    if(modepenyiraman == "TE"){
                                        setmodepenyiraman("BT")
                                    }else{
                                        if (modepenyiraman == "BT"){
                                            setmodepenyiraman("TW")
                                        } else {
                                            setmodepenyiraman("TE")
                                        }
                                    }
                                    settrigger(!trigger)
                                }}
                                    
                                onTouchStart={() => {
                                    if(modepenyiraman == "TE"){
                                        setmodepenyiraman("BT")
                                    }else{
                                        if (modepenyiraman == "BT"){
                                            setmodepenyiraman("TW")
                                        } else {
                                            setmodepenyiraman("TE")
                                        }
                                    }
                                    settrigger(!trigger)
                                }}
                            >
                                <span className="siram-text">
                                    MODE : {modepenyiraman}
                                </span>
                            </button>





                            <button className="tombol mati">
                                <span className="siram-text">
                                    TERAKHIR
                                    <br></br>
                                    {terakhirsiram}

                                    {/* LAST = {terakhirsiram} */}
                                </span>
                            </button>
                        </div>
                        <div className="kanan">
                            <div className="kananatas">
                                <div className="rangewrap">
                                    <div className="rangewrapchild">
                                        <input onChange={(e)=>{settreshold(e.target.value)}} value={treshold} type="range" min="0" max="100" className="level" 
                                        onMouseUp={
                                            ()=>
                                            settrigger(!trigger)
                                        }
                                        onTouchEnd={
                                            ()=>
                                            settrigger(!trigger)
                                        }
                                        style={{
                                        background: `linear-gradient(
                                            to top,
                                            #662D07 0%,
                                            #662D07 ${treshold}%,
                                            #01268a ${kelembapan}%,
                                            #ddd ${treshold}%,
                                            #ddd 100%
                                        )`

                                        }}
                                    />
                                    </div> 
                                    <div className="bulatwrap">
                                        <Box className="bulat" top={`${100-kelembapan}%`} ></Box>
                                    </div>
                                </div>
                            </div>
                            <div className="kananbawah">
                                <Box className="tombol mati kanan">
                                    <span className="siram-text kecil">
                                        {treshold}/100
                                    </span>
                                </Box>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </>
    )
}

export default Moistpage
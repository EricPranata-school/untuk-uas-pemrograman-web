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
import { useState, useEffect, useEffectEvent } from "react"
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import { Box } from "@chakra-ui/react"
import { map } from "framer-motion/client"
const StatisticPage = () => {

    const API_URL = "192.168.100.7";


    const formatDate = (date) => {
    const d = new Date(date)

    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, "0")
    const day = String(d.getDate()).padStart(2, "0")

    return `${year}-${month}-${day}`
    }

    const [selectedDate, setSelectedDate] = useState(Date())
    const [datakelembapan, setdatakelembapan] = useState([])
    const [datafrekuensi, setdatafrekuensi] = useState([])
    const [availableDates, setavailableDates] = useState([])
    const [update, setupdate] = useState([])
    function ambil (){

        const formateddate=formatDate(selectedDate)

        fetch(`http://${API_URL}/getfrekuensi.php?date=${formateddate}`)
        .then(res => res.json())
        .then(data => {
        let formattedDataFrekuensi = data.map((item) => {
        return{
            jamfrekuensi: parseInt(
                item.jam
            ),


            banyakfrekuensi: parseFloat(
                item.frekuensi
            )
        }
        })
        if (formattedDataFrekuensi==null || formattedDataFrekuensi.length==0) {}
        else{
        const tempfrekuensi=[...formattedDataFrekuensi]
        for (let i = 0; i <= 24 ; i++) {
            if (tempfrekuensi.length - 1 < i){
                tempfrekuensi.push({jamfrekuensi: i, banyakfrekuensi: 0})

            }
            if (tempfrekuensi[i].jamfrekuensi != i){
                tempfrekuensi.splice(i, 0, {jamfrekuensi: i, banyakfrekuensi: 0})

            }
        }
        formattedDataFrekuensi=tempfrekuensi
        }

        setdatafrekuensi(formattedDataFrekuensi)

        })

        fetch(`http://${API_URL}/getdata.php?date=${formateddate}`)
        .then(res => res.json())
        .then(data => {
        const formattedData = data.map((item) => {


        const jamvar = parseInt(
            item.jamawal.split(":")[0]
        )

        const menitvar = parseFloat(
        ((item.jamawal.split(":")[1])/60)
        )
        return{
            jamawal: parseFloat(
                jamvar+menitvar
            ),


            kelembapan_awal: Number(
            item.kelembapan
            )
        }
        })

        setdatakelembapan(formattedData)

        })
    }
                        
    useEffect(() => {
        fetch(`http://${API_URL}/tersedia.php?`)
        .then(res => res.json())
        .then(data => {
            const available = [];

            for (let i = 0; i < data.length; i++) {
                available.push(data[i].tanggals);
            }
                setavailableDates(available)
        })
    }, [])

    useEffect(() => {
        ambil()
    }, [selectedDate])
    
    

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
                        <div className="setengahbawah">
                            <Box
                                bg="white"
                                p={5}
                                borderRadius="20px"
                                boxShadow="lg"
                                width="200px"
                                height={"50px"}
                                backgroundColor={"darkgreen"}
                                display={"flex"}
                                justifyContent={"center"}
                                alignItems={"center"}
                                marginRight={"10px"}
                            >
                                <DatePicker
                                selected={selectedDate}
                                onChange={(date) => setSelectedDate(date)}
                                includeDates={availableDates}
                                dateFormat="yyyy-MM-dd"
                                placeholderText="select"
                                className="datepick"
                                />
                            </Box>
                        </div>
                    </div>
                    <div className="bighalf">
                        <div className="halfchart">
                            <h2 className="keterangan">Data Kelembaban</h2>
                            {/* tampilan statistik */}
                            <div style={{ width: "100%", height: "100%" }}>
                            <ResponsiveContainer width={"95%"} minWidth={"1"} height={"100%"} minHeight={"1"}>
                                <LineChart data={datakelembapan}>
                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis dataKey="jamawal" type="number" ticks={[0,2,4,6,8,10,12,14,16,18,20,22,24]} />

                                <YAxis />

                                <Tooltip />
                                
                                <Line
                                    type="monotone"
                                    dataKey="kelembapan_awal"
                                    stroke="rgb(0, 167, 0)"
                                    strokeWidth={3}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                            </div>
                            {/* end of tampil data statistic */}
                        </div>



                        <div className="halfchart">
                            <h2 className="keterangan">Frekuensi Penyiraman</h2>
                            {/* tampilan statistik */}
                            <div style={{ width: "100%", height: "100%" }}>
                            <ResponsiveContainer width={"95%"} minWidth={"1"} height={"100%"} minHeight={"1"}>
                                <LineChart data={datafrekuensi}>
                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis dataKey="jamfrekuensi" type="number" ticks={[0,2,4,6,8,10,12,14,16,18,20,22,24]} />

                                <YAxis />

                                <Tooltip />
                                
                                <Line
                                    type="monotone"
                                    dataKey="banyakfrekuensi"
                                    stroke="rgb(0, 167, 0)"
                                    strokeWidth={3}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                            </div>
                            {/* end of tampil data statistic */}
                        </div>






                    </div>
                    
                </div>
            </div>
        </>
    )
}

export default StatisticPage
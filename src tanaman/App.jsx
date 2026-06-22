import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homesss from './pages/Home'
import Moistpage from './pages/moist'
import StatisticPage from './pages/statistic'
import { ChakraProvider, defaultSystem } from '@chakra-ui/react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <ChakraProvider value={defaultSystem}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Homesss></Homesss>}></Route>
          <Route path='/moist' element={<Moistpage/>}></Route>
          <Route path='/statistic' element={<StatisticPage/>}></Route>

        </Routes>
      </BrowserRouter>
    </ChakraProvider>
  )
}

export default App

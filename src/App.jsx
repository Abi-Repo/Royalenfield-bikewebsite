import React, { useEffect, useState } from 'react'
import Background from './Components/Background/Background';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';

const App = () => {

  let heroData = [
    { text1: "Ride like a legend", text2: "live forever." },
    { text1: "Built for the road", text2: "born for the soul." },
    { text1: "One ride", text2: "a thousand stories." },
  ];

  let [heroCount, setHeroCount] = useState(2)
  let [playStatus, setPlayStatus] = useState(false)

  useEffect(()=>{
    setInterval(()=>{
      setHeroCount((count)=>{return count===2?0:count+1})
    },4000);
  },[])

  return (
    <div>
      <Background heroCount={heroCount} playStatus={playStatus} />
      <Navbar/>
      <Hero
      heroCount={heroCount}
      playStatus={playStatus}
      setHeroCount={setHeroCount}
      setPlayStatus={setPlayStatus}
      heroData={heroData[heroCount]}
      />
    </div>
  )
}

export default App
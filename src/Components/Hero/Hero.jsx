import React from 'react'
import next from '../../assets/next.png'
import pause_icon from '../../assets/pause_icon.png'
import play_icon from '../../assets/play_icon.png'
import './Hero.css'
const Hero = ({
  setHeroCount,
  setPlayStatus,
  heroData,
  heroCount,
  playStatus,
}) => {
  return (
    <div className="hero">
      <div className="hero-text">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>
      <div className="hero-explore">
        <p>Explore bikes</p>
        <img src={next} alt="" className="arrow" />
      </div>
      <div className="hero-dot-play">
        <ul className="hero-dots">
          <li
            onClick={() => setHeroCount(0)}
            className={heroCount === 0 ? "hero-dot orange" : "hero-dot"}
          ></li>
          <li
            onClick={() => setHeroCount(1)}
            className={heroCount === 1 ? "hero-dot orange" : "hero-dot"}
          ></li>
          <li
            onClick={() => setHeroCount(2)}
            className={heroCount === 2 ? "hero-dot orange" : "hero-dot"}
          ></li>
        </ul>
        <div className="hero-play">
          <img
            src={playStatus ? pause_icon : play_icon}
            onClick={() => setPlayStatus(!playStatus)}
            className="circlebtn"
          />
          <p>see the video</p>
        </div>
      </div>
    </div>
  );
};

export default Hero
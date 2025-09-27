import React from 'react'
import './Background.css'
import img1 from '../../assets/img1.jpg'
import img2 from '../../assets/img2.jpg'
import img3 from '../../assets/img3.jpg'
import ryvideo from '../../assets/ryvideo.mp4'


const Background = ({heroCount, playStatus}) => {
  if (playStatus) {
    return (
      <video className="background effect" autoPlay loop muted>
        <source src={ryvideo} type='video/mp4' />
      </video>
    );
  } else if (heroCount === 0) {
    return <img src={img1} className="background effect" />;
  } else if (heroCount === 1) {
    return <img src={img2} className="background effect" />;
  } else if (heroCount === 2) {
    return <img src={img3} className="background effect" />;
  }
}

export default Background
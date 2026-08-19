import React from 'react'
import video from '../assets/Images/lahngavideo.mp4'
import '../CSS/Videosection.css'

const Videosection = () => {
  return (
    <section className="video-section">
      <video
        className="luxury-video"
        src={video}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="video-overlay"></div>

      <div className="video-content">
        <p className="video-subtitle">RIWAAZ COUTURE</p>

        <h1>
          Elegance That
          <span> Speaks For You</span>
        </h1>

        <p className="video-description">
          Discover timeless lehengas crafted for your most beautiful moments.
        </p>

        <div className="video-buttons">
          <button className="gold-btn">Explore Collection</button>
          <button className="outline-btn">Shop Now</button>
        </div>
      </div>

      <div className="scroll-indicator">
        <span></span>
        <p>Scroll to explore</p>
      </div>
    </section>
  )
}

export default Videosection
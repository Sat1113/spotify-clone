import React, { useState, useEffect } from 'react';
import './AlbumCover.css';

// Import images
import AlbumCover1 from '../assets/AlbumCover1.jpeg';
import AlbumCover2 from '../assets/AlbumCover2.jpeg';
import AlbumCover3 from '../assets/AlbumCover3.jpeg';
import AlbumCover4 from '../assets/AlbumCover4.jpeg';
import AlbumCover5 from '../assets/AlbumCover5.jpeg';

// Image array using imported references
const albumImages = [
  AlbumCover1,
  AlbumCover2,
  AlbumCover3,
  AlbumCover4,
  AlbumCover5
];

// First, add song data to match your albums
const albumData = [
  {
    image: AlbumCover1,
    songs: ["New Jeans "]
  },
  {
    image: AlbumCover2,
    songs: ["All I Want For Christmas Is You"]
  },
  {
    image: AlbumCover3,
    songs: ["Taste"]
  },
  {
    image: AlbumCover4,
    songs: ["Die With A Smile"]
  },
  {
    image: AlbumCover5,
    songs: ["SICKO MODE"]
  }
];

const AlbumCover = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === albumImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentIndex(currentIndex === albumImages.length - 1 ? 0 : currentIndex + 1);
  };

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? albumImages.length - 1 : currentIndex - 1);
  };

  // Function to get next 4 songs
  const getUpNextSongs = () => {
    const nextSongs = [];
    let index = currentIndex;
    
    // Get next 4 songs, wrapping around to start if needed
    for (let i = 1; i <= 4; i++) {
      index = (currentIndex + i) % albumData.length;
      nextSongs.push(albumData[index]);
    }
    return nextSongs;
  };

  return (
    <div>
      <div className="slider-container border-red-300 border-2">
        <button className="slider-button prev" onClick={prevSlide}>
          &lt;
        </button>
        
        <div className="slider-image">
          <img 
            src={albumImages[currentIndex]} 
            alt={`Album cover ${currentIndex + 1}`} 
          />
        </div>

        <button className="slider-button next" onClick={nextSlide}>
          &gt;
        </button>

        <div className="slider-dots">
          {albumImages.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
      
      <div className="up-next-container">
        <h3>UP NEXT</h3>
        <div className="song-list">
          {getUpNextSongs().map((album, index) => (
            <div key={index} className="upcoming-album">
              <img 
                src={album.image} 
                alt={`Album ${index + 1}`} 
                className="mini-album-cover"
              />
              <div className="song-info">
                <p className="next-song">{album.songs[0]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlbumCover;
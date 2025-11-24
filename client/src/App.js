import logo from './logo.svg';
import { useState, useEffect, createContext, useContext } from 'react';
import './App.css';
import Activebar from './components/active-bar';
import Navbar from './components/nav_bar';
import AlbumCover from './components/album_cover';
import ListOfSongs from './components/list_of_songs';
import { albumSquare } from './test-constants';

const AudioPlayerContext = createContext();


function App() {
  const [coverArt, setCoverArt] = useState(albumSquare);
  const [artistName, setArtistName] = useState("");
  const [songName, setSongName] = useState("");
  const [songData, setSongData] = useState("");

  return (
    <AudioPlayerContext.Provider value={[
      coverArt, setCoverArt,
      artistName, setArtistName,
      songName, setSongName,
      songData, setSongData
    ]}>
      <div className="fixed top-0 bottom-0 left-0 bg-pink-700 w-60">
        <Navbar/>
      </div>

      <div className="fixed top-0 bottom-0 right-0 bg-yellow-300 w-96">
        <AlbumCover/>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-violet-900">
        <Activebar/>
        hi there stupid
      </div>
      <div className="App min-h-screen bg-white">
            <div className="flex justify-center">
                <div className="w-full max-w-3xl">
                    <ListOfSongs />
                </div>
            </div>
        </div>
      

    </AudioPlayerContext.Provider>
  );
}

export { AudioPlayerContext as PlayerContext };
export default App;

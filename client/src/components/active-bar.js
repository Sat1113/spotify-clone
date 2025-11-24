import './active-bar.css';
import template from '../assets/template-song.png';
import { BiSkipPrevious, BiPlay, BiPause, BiSkipNext } from 'react-icons/bi';
import { useContext } from 'react';
import { albumSquare } from "../test-constants";
import { PlayerContext } from '../App';


const Activebar = () => {
    const [   coverArt, setCoverArt,
        artistName, setArtistName,
        songName, setSongName,
        songData, setSongData ] = useContext(PlayerContext);

    
    return(
        <div className="flex items-center px-4">
            <div className="active-song flex items-center w-1/5">
                <img src={albumSquare} alt="album-cover" className="w-24 h-24 rounded-lg"/>
                <div className="flex flex-col">
                    <p className="details">Song name</p>
                    <p className="details">Artist</p>
                </div>
            </div>
            
            <div className="buttons-container p-10 flex justify-center gap-5 w-3/5">
                <button className="buttons w-18">
                    <BiSkipPrevious size={30} className="mx-auto"/>
                </button>
                <button className="buttons flex justify-center">
                    <BiPlay size={30} className="-mr-1 my-auto"/>
                    <BiPause size={30} className="-ml-1 my-auto"/>
                </button>
                <button className="buttons w-18">
                    <BiSkipNext size={30} className="mx-auto"/>
                </button>
            </div>
        </div>
    )
}

export default Activebar;
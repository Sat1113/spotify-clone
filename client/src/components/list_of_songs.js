const ListOfSongs = () => {
    const songs = [
        { id: 1, title: "晴天", artist: "Jay Chou" },
        { id: 2, title: "Right Now", artist: "New Jeans" },
        { id: 3, title: "annie.", artist: "wave to earth" },
        { id: 4, title: "All I Want for Christmas is You", artist: "Mariah Carey" },
        { id: 5, title: "Die With A Smile", artist: "Bruno Mars, Lady Gaga" },
        { id: 6, title: "Taste", artist: "Sabrina Carpenter" },
        { id: 7, title: "New Jeans", artist: "New Jeans" },
        { id: 8, title: "Sunny day", artist: "beabadoobee" },
        { id: 9, title: "APT", artist: "Bruno Mars, Rose" },

    ];

    return (
        <div className="relative list-of-songs py-16 pr-8 ">
            <div className="absolute flex flex-row mb-6 h-20 w-full ">
                <h1 className=" text-xl font-bold mt-8  w-1/3">
                    Recommended Songs
                </h1>
                <h1 className=" text-xl font-bold mt-8 w-1/3">
                    Top Songs
                </h1>
                <h1 className=" text-xl font-bold mt-8 w-1/3">
                    Liked Songs
                </h1>
            </div>
            
            <div className="grid grid-cols-3 gap-8 mt-24">
                {songs.map((song) => (
                    <div key={song.id} 
                         className="flex items-center space-x-4 hover:bg-gray-100 py-2 pr-2 rounded-md cursor-pointer">
                        <div className="w-20 h-20 bg-red-500 flex-shrink-0"></div>
                        <div className="flex flex-col">
                            <span className="text-lg font-semibold">{song.title}</span>
                            <span className="text-gray-600">{song.artist}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ListOfSongs;








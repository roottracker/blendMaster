
'use client'
export const SpotifyFile = () => {
    // Enviar arquivo de audio para extração de dados (Nome do arquivo, True peak, duração, LUFS, etc.)
    const handleButton = () => {
        console.log("Clicou")
    }
    return(
        <>
        <div className="flex w-[50vw] min-h-90 h-auto justify-center items-center flex-col gap-5  border">
            <h1 className="font-bold text-[21pt] tracking-[2px]">Spotify</h1>
            <p>Selecione um arquivo</p>
            <input type="file" name="spotifyTrackFile" id="" className="cursor-pointer" accept=".wav, .flac"/>
            <button className="border w-20 rounded-[21px] cursor-pointer hover:bg-black hover:text-white hover:scale-[1.15] duration-500" onClick={handleButton}>Enviar</button>
        </div>
        </>
    )
}
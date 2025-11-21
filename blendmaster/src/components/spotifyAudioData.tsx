interface audioData{
    name?: String,
    duration?: String,
    TP?: number,
    LUFS?: number,
}

export const SpotifyAudioData = (data: audioData) => {
    return(
        <div className="flex w-[50vw] min-h-100 h-auto justify-center items-center flex-col gap-5  border">
            <h1 className="font-bold text-[21pt] tracking-[2px]">Dados do arquivo</h1>
            <ul>
                <li>
                    <p>Nome:</p>
                    <p>{data.name}</p>
                </li>
                <li>
                    <p>Duração: </p>
                    <p>{data.duration}</p>
                </li>
                <li>
                    <p>True Peak: </p>
                    <p>{data.TP}</p>
                </li>
                <li>
                    <p>LUFS: </p>
                    <p>{data.LUFS}</p>
                </li>
            </ul>
            
        </div>
    )
}
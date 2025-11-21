import Image from "next/image";
import { SpotifyFile } from "../components/spotifyPreview";
import { SpotifyAudioData } from "../components/spotifyAudioData";

export default function Home() {
  return(
    <>
    <main>
      <section className="flex w-full flex-row justify-center items-center">
        <div className="flex w-[50vw] min-h-120 justify-center">
          <SpotifyFile/>
        </div>
        <div className="flex w-[50vw] min-h-120 justify-center">
          <SpotifyAudioData/>
        </div>
      </section>
    </main>
    </>
  )
}

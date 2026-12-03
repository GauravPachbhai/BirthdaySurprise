import { useRef, useState } from 'react'
import { SONG_SRC, SONG_TITLE } from '../config.js'

const SONG_STANZAS = [
  `Meri baahon ko teri saanson ki jo
Aadatein lagi hain waisi
Jee leti hoon ab main thoda aur
Meri dil ki ret pe
Aankhon ki jo pade parchhai teri
Pee leti hoon tab main thoda aur`,
  `Jaane kaun hai tu mera
Main naa jaanu ye magar
Jahaan jaaun main karoon main wahaan
Tera hi zikar`,
  `Mujhe tu raazi lagta hai
Jeeti hui baazi lagta hai
Tabiyat taazi lagta hai
Ye tune kya kiya`,
  `Main dil ka raaz kehta hoon
Ke jab jab saansein leta hoon
Tera hi naam leta hoon
Ye tune kya kiya.`,
]

export default function Page5Song() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [mediaError, setMediaError] = useState(false)

  const togglePlayback = async () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      return
    }
    setMediaError(false)
    try {
      await audioRef.current.play()
    } catch {
      setMediaError(true)
    }
  }

  const seek = (event) => {
    const nextTime = Number(event.target.value)
    audioRef.current.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  const formatTime = (time) => `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`

  return (
    <section className="song-page page-face">
      <p className="page-kicker">A little tune, to our relatonship</p>
      <h1>Your song <span aria-hidden="true">🎵</span></h1>
      <div className={`vinyl-record${playing ? ' spinning' : ''}`} aria-label="Vinyl record">
        <span className="vinyl-label"><span aria-hidden="true">♡</span></span>
      </div>
      <p className="song-title">{SONG_TITLE}</p>
      <audio ref={audioRef} src={SONG_SRC} preload="metadata" onTimeUpdate={() => setCurrentTime(audioRef.current.currentTime)} onLoadedMetadata={() => setDuration(audioRef.current.duration)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setMediaError(true)} />
      <div className="song-controls">
        <button className="play-button" type="button" onClick={togglePlayback} aria-label={playing ? 'Pause song' : 'Play song'}>{playing ? 'Ⅱ' : '▶'}</button>
        <span className="song-time">{formatTime(currentTime)}</span>
        <input aria-label="Song progress" type="range" min="0" max={duration || 0} step="0.1" value={Math.min(currentTime, duration || 0)} onChange={seek} style={{ '--song-progress': `${duration ? (currentTime / duration) * 100 : 0}%` }} />
        <span className="song-time">{formatTime(duration)}</span>
      </div>
      {mediaError && <p className="media-note">Add your MP3 at <b>public{SONG_SRC}</b></p>}
      <p className="song-origin">💞 This song takes me back to the first step of our relationship.</p>
      <details className="lyrics-area">
        <summary>Sing along 🎤</summary>
        <div className="lyrics-stanzas">
          {SONG_STANZAS.map((stanza) => <p key={stanza}>{stanza}</p>)}
        </div>
      </details>
    </section>
  )
}
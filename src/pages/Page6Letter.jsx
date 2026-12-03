import { useEffect, useRef, useState } from 'react'
import { LETTER_LINES, ENDSONG_SRC, ENDSONG_TITLE } from '../config.js'
import letterBackground from '../assets/Photos/LetterBackground.jpeg'
import letterPhoto from '../assets/Photos/letter.jpeg'

export default function Page6Letter({ isActive = false }) {
    const audioRef = useRef(null)
    const letterCopyRef = useRef(null)
    const [visibleLines, setVisibleLines] = useState(0)
    const [playing, setPlaying] = useState(false)
    const [musicError, setMusicError] = useState(false)
    const [photoOpen, setPhotoOpen] = useState(false)

    const toggleMusic = async () => {
        if (playing) {
            audioRef.current.pause()
            return
        }
        setMusicError(false)
        try {
            await audioRef.current.play()
        } catch {
            setMusicError(true)
        }
    }

    useEffect(() => {
        const timer = window.setInterval(() => {
            setVisibleLines((visible) => {
                if (visible >= LETTER_LINES.length) {
                    window.clearInterval(timer)
                    return visible
                }
                return visible + 1
            })
        }, 1100)
        return () => window.clearInterval(timer)
    }, [])

    useEffect(() => {
        if (!isActive || !audioRef.current) return undefined

        const audio = audioRef.current
        audio.play().then(() => setMusicError(false)).catch(() => setMusicError(true))
        return () => audio.pause()
    }, [isActive])

    useEffect(() => {
        if (isActive && letterCopyRef.current) {
            letterCopyRef.current.scrollTop = 0
        }
    }, [isActive])

    return (
        <section className="letter-page page-face">
            <img className="letter-background" src={letterBackground} alt="" aria-hidden="true" />
            <div className="letter-background-wash" aria-hidden="true" />
            <audio
                ref={audioRef}
                className="letter-audio"
                src={ENDSONG_SRC}
                loop
                preload="auto"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onError={() => setMusicError(true)}
            />
            <header className="page-heading">
                <p className="page-kicker">A few words from me</p>
                <h1>A letter <span aria-hidden="true">💌</span></h1>
                <div className="letter-song-control">
                    <button className="letter-song-toggle" type="button" onClick={toggleMusic} aria-label={playing ? 'Pause letter song' : 'Play letter song'} aria-pressed={playing}>
                        <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
                    </button>
                    <span className="letter-song-title">{ENDSONG_TITLE}</span>
                </div>
                {musicError && <p className="letter-song-error" aria-live="polite">Tap play to start the song. If it still will not play, check src/config.js.</p>}
            </header>
            <div className="letter-layout">
                <figure className="letter-photo">
                    <button className="letter-photo-trigger" type="button" onClick={() => setPhotoOpen(true)} aria-label="Enlarge our favorite photo">
                        <span className="photo-placeholder"><span aria-hidden="true">♡</span><small>OUR PHOTO</small></span>
                        <img src={letterPhoto} alt="" onError={(event) => event.currentTarget.classList.add('photo-unavailable')} />
                    </button>
                    <figcaption>One of my favorite days 💖 <span aria-hidden="true">↗</span></figcaption>
                </figure>
                <div ref={letterCopyRef} className="letter-copy" aria-live="polite">
                    {LETTER_LINES.slice(0, visibleLines).map((line, index) => <p className={index === 0 || index === LETTER_LINES.length - 1 ? 'letter-emphasis' : ''} key={`${index}-${line}`}>{line}</p>)}
                    {visibleLines < LETTER_LINES.length && <span className="letter-caret" aria-hidden="true" />}
                    {visibleLines < LETTER_LINES.length && <button className="letter-skip" type="button" onClick={() => setVisibleLines(LETTER_LINES.length)}>Read the rest</button>}
                </div>
            </div>
            {photoOpen && (
                <div className="letter-photo-lightbox" role="dialog" aria-modal="true" aria-label="Our favorite photo" onClick={() => setPhotoOpen(false)}>
                    <div className="letter-photo-viewer" onClick={(event) => event.stopPropagation()}>
                        <button className="letter-photo-close" type="button" aria-label="Close enlarged photo" onClick={() => setPhotoOpen(false)}>×</button>
                        <img src={letterPhoto} alt="A favorite photo of the two of you" />
                        <p>One of my favorite days 💖</p>
                    </div>
                </div>
            )}
        </section>
    )
}
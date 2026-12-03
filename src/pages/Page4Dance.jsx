import { useCallback, useEffect, useRef, useState } from 'react'
import { STORY_PHOTOS, VIDEO_CHOICES } from '../config.js'
import useVideoThumbnail from '../hooks/useVideoThumbnail.js'

function VideoChoiceButton({ choice, index, selected, onSelect, onThumbnail }) {
  const { thumbnail, failed } = useVideoThumbnail(choice.src)

  useEffect(() => {
    if (thumbnail) onThumbnail(choice.src, thumbnail)
  }, [choice.src, onThumbnail, thumbnail])

  return (
    <button className={`video-choice${selected ? ' selected' : ''}`} type="button" onClick={onSelect} aria-pressed={selected}>
      <span className="video-choice-thumb">
        {thumbnail ? <img src={thumbnail} alt="" /> : <span aria-hidden="true">{failed ? '!' : '▶'}</span>}
      </span>
      <span className="video-choice-number">0{index + 1}</span>
      <span className="video-choice-title">{choice.title}</span>
    </button>
  )
}

export default function Page4Dance() {
  const videoRef = useRef(null)
  const [selected, setSelected] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [mediaError, setMediaError] = useState(false)
  const [thumbnails, setThumbnails] = useState({})
  const video = VIDEO_CHOICES[selected]
  const saveThumbnail = useCallback((src, thumbnail) => {
    setThumbnails((current) => current[src] ? current : { ...current, [src]: thumbnail })
  }, [])

  const playVideo = async () => {
    setMediaError(false)
    try {
      await videoRef.current.play()
      setPlaying(true)
    } catch {
      setMediaError(true)
    }
  }

  return (
    <section className="dance-page page-face">
      <div className="dance-memories" aria-hidden="true">
        {STORY_PHOTOS.slice(0, 4).map((photo, index) => <img className={`drifting-photo drifting-photo-${index + 1}`} src={photo.src} alt="" key={photo.src} onError={(event) => event.currentTarget.classList.add('photo-unavailable')} />)}
      </div>
      <header className="page-heading">
        <p className="page-kicker">A little moment on repeat</p>
        <h1>Our dance <span aria-hidden="true">🎞️</span></h1>
      </header>
      <div className="cinema-frame">
        <div className="cinema-holes" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
        <div className="cinema-screen">
          <video ref={videoRef} key={video.src} src={video.src} poster={thumbnails[video.src]} controls playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setMediaError(true)} />
          {!playing && <button className="video-play" type="button" onClick={playVideo} aria-label={`Play ${video.title}`}><span aria-hidden="true">▶</span><small>TAP TO PLAY</small></button>}
          {mediaError && <p className="media-note">Add this video as <b>{video.src.split('/').pop()}</b></p>}
        </div>
        <div className="cinema-holes" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
      </div>
      <div className="video-picker" aria-label="Choose a dance video">
        {VIDEO_CHOICES.map((choice, index) => (
          <VideoChoiceButton
            key={choice.src}
            choice={choice}
            index={index}
            selected={selected === index}
            onSelect={() => { setSelected(index); setPlaying(false); setMediaError(false) }}
            onThumbnail={saveThumbnail}
          />
        ))}
      </div>
    </section>
  )
}
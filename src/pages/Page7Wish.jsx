import { useEffect, useRef, useState } from 'react'
import { NAME } from '../config.js'
import finalPhoto from '../assets/Photos/Wish.jpeg'
import videoPoster from '../assets/Photos/Happy Birthday Hat Selfie.png'
import surpriseVideo from '../assets/videos/Surprisewish.mp4'

export default function Page7Wish({ onReplay }) {
  const [opened, setOpened] = useState(false)
  const [activeMemory, setActiveMemory] = useState(0)
  const videoRef = useRef(null)
  const swipeStartX = useRef(null)

  useEffect(() => {
    if (activeMemory !== 1 && videoRef.current) {
      videoRef.current.pause()
    }
  }, [activeMemory])

  const handlePointerDown = (event) => {
    swipeStartX.current = event.clientX
  }

  const handlePointerUp = (event) => {
    if (swipeStartX.current === null) return

    const swipeDistance = event.clientX - swipeStartX.current
    swipeStartX.current = null
    if (Math.abs(swipeDistance) >= 45) {
      setActiveMemory((current) => (current + 1) % 2)
    }
  }

  return (
    <section className={`ending-page page-face${opened ? ' gift-opened' : ''}`}>
      {!opened ? (
        <>
          <p className="page-kicker">One last little thing</p>
          <h1>A gift for you <span aria-hidden="true">🎁</span></h1>
          <button className="gift-box" type="button" onClick={() => setOpened(true)} aria-label="Open your birthday gift">
            <span className="gift-lid" /><span className="gift-bow" /><span className="gift-body"><i /></span>
          </button>
          <p className="gift-prompt">Tap to open</p>
        </>
      ) : (
        <>
          <div className="fireworks" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <span className={`firework firework-${index + 1}`} key={index} />)}</div>
          <p className="page-kicker">Today is all yours 🎉</p>
          <h1>Happy Birthday <span aria-hidden="true">🎂</span>,<br /><span>{NAME}</span> 💖</h1>
          <div
            className="wish-card-deck"
            aria-label="A favorite photo and a surprise video. Swipe to switch cards."
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { swipeStartX.current = null }}
          >
            <figure className={`wish-card wish-photo-card${activeMemory === 0 ? ' is-active' : ' is-stacked'}`} aria-hidden={activeMemory !== 0} inert={activeMemory !== 0}>
              <div className="wish-card-media">
                <span className="photo-placeholder"><span aria-hidden="true">♡</span><small>ONE LAST PHOTO</small></span>
                <img src={finalPhoto} alt="A favorite photo together" onError={(event) => event.currentTarget.classList.add('photo-unavailable')} />
              </div>
              <figcaption>One last favorite photo 💖</figcaption>
            </figure>
            <figure className={`wish-card wish-video-card${activeMemory === 1 ? ' is-active' : ' is-stacked'}`} aria-hidden={activeMemory !== 1} inert={activeMemory !== 1}>
              <div className="wish-card-media">
                <video
                  ref={videoRef}
                  src={surpriseVideo}
                  poster={videoPoster}
                  controls
                  playsInline
                  preload={activeMemory === 1 ? 'metadata' : 'none'}
                  aria-label="A birthday surprise video"
                />
              </div>
              <figcaption>A little surprise for you 🎥</figcaption>
            </figure>
          </div>
          <div className="wish-card-controls" aria-label="Choose a birthday memory">
            <button type="button" aria-label="Show photo" aria-pressed={activeMemory === 0} onClick={() => setActiveMemory(0)}>←</button>
            <span aria-live="polite">{activeMemory === 0 ? 'Photo 1 of 2' : 'Surprise video 2 of 2'}</span>
            <button type="button" aria-label="Show surprise video" aria-pressed={activeMemory === 1} onClick={() => setActiveMemory(1)}>→</button>
          </div>
          <p className="wish-card-hint">Swipe either way to switch memories</p>
          <button className="btn replay-button" type="button" onClick={onReplay}><span aria-hidden="true">↺</span> Play again</button>
        </>
      )}
    </section>
  )
}
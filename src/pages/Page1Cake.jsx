import { useEffect, useMemo, useRef, useState } from 'react'
import { createCake } from '../components/Cake3D.jsx'
import { NAME, WISH } from '../config.js'

const COLORS = ['#B03A5E', '#F6B93B', '#ffffff', '#E88AA3']

export default function Page1Cake({ onNext }) {
  const canvasRef = useRef(null)
  const cake = useRef(null)
  const [left, setLeft] = useState(3)
  const [msg, setMsg] = useState('')
  const [hasCake, setHasCake] = useState(true)
  const [celebration, setCelebration] = useState(false)
  const [micUnavailable, setMicUnavailable] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    try {
      cake.current = createCake(canvasRef.current, (candlesLeft) => {
        setLeft(candlesLeft)
        if (candlesLeft === 0) {
          setCelebration(true)
          cake.current?.playBirthdayTune().catch(() => { })
        }
      })
    } catch {
      queueMicrotask(() => setHasCake(false))
    }
    return () => cake.current?.dispose()
  }, [])

  const blowWithMic = async () => {
    try {
      await cake.current.startMic()
      setMsg('Now blow on your phone!')
    } catch {
      setMicUnavailable(true)
      setMsg(window.isSecureContext
        ? 'Mic access is blocked. Use the button to blow out all candles.'
        : 'Mobile mic needs HTTPS. Use the button to blow out all candles.')
    }
  }

  const toggleSound = () => {
    const nextMuted = !muted
    setMuted(nextMuted)
    cake.current?.setMuted(nextMuted)
  }

  const confetti = useMemo(
    () =>
      Array.from({ length: 50 }, (_, index) => ({
        left: (index * 37) % 100 + '%',
        background: COLORS[index % COLORS.length],
        animationDuration: 2.5 + (index % 8) * 0.35 + 's',
        animationDelay: (index % 7) * 0.14 + 's',
      })),
    []
  )

  return (
    <>
      <button
        className="sound-toggle"
        type="button"
        aria-label={muted ? 'Turn birthday music on' : 'Turn birthday music off'}
        aria-pressed={muted}
        title={muted ? 'Turn birthday music on' : 'Turn birthday music off'}
        onClick={toggleSound}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 10v4h3l5 4V6l-5 4H4Z" />
          {muted ? (
            <path d="m16 9 5 6m0-6-5 6" />
          ) : (
            <>
              <path d="M15 9a4 4 0 0 1 0 6" />
              <path d="M17.5 6.5a8 8 0 0 1 0 11" />
            </>
          )}
        </svg>
      </button>

      <div className="fairy-lights" aria-hidden="true">
        <span className="light-wire" />
        {Array.from({ length: 11 }, (_, index) => (
          <span
            className="fairy-bulb"
            key={index}
            style={{ left: `${7 + index * 8.6}%`, top: `${10 + Math.abs(5 - index) * 5}%` }}
          />
        ))}
      </div>

      <div className="intro">
        <span className="crown-doodle" aria-hidden="true">♕</span>
        <h1><span>Happy</span><span>Birthday <i>♡</i></span></h1>
        <div className="name"><span>{NAME}</span><b aria-hidden="true">♡</b></div>
        <p className="wish">{WISH}</p>
        <div className="heart-divider" aria-hidden="true"><span />♡<span /></div>
      </div>

      <canvas ref={canvasRef} className="scene" aria-label="3D birthday cake with candles" />

      <div className="hint">
        {!hasCake
          ? '3D is unavailable on this device; you can still continue.'
          : left > 0
            ? msg || 'Tap the candle flames to blow them out 🕯️'
            : celebration ? 'Make a wish, Poonam! ✨' : 'Make a wish ✨'}
      </div>

      <div className="row">
        {left > 0 && hasCake && (
          micUnavailable ? (
            <button className="btn ghost" onClick={() => cake.current?.blowCandles()}>
              <span aria-hidden="true">✦</span> Blow out candles
            </button>
          ) : (
            <button className="btn ghost" onClick={blowWithMic}>
              <span aria-hidden="true">♩</span> Blow with mic
            </button>
          )
        )}
        <button className="btn" type="button" disabled={left > 0 && hasCake} onClick={onNext}>
          <span aria-hidden="true">▤</span> {hasCake ? 'Turn the page' : 'Continue'} <span aria-hidden="true">→</span>
        </button>
      </div>

      {celebration && (
        <div className="party-poppers" aria-hidden="true">
          <span className="popper popper-left"><i /><i /><i /><i /><i /></span>
          <span className="popper popper-right"><i /><i /><i /><i /><i /></span>
        </div>
      )}
      {left === 0 && confetti.map((s, i) => <i key={i} className="c" style={s} />)}
    </>
  )
}
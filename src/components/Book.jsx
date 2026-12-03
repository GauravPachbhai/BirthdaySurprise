import { useEffect, useState } from 'react'
import Page1Cake from '../pages/Page1Cake.jsx'
import Page2Story from '../pages/Page2Story.jsx'
import Page3Quiz from '../pages/Page3Quiz.jsx'
import Page4Dance from '../pages/Page4Dance.jsx'
import Page5Song from '../pages/Page5Song.jsx'
import Page6Letter from '../pages/Page6Letter.jsx'
import Page7Wish from '../pages/Page7Wish.jsx'

export default function Book() {
  const [page, setPage] = useState(0)
  const [hearts, setHearts] = useState(0)
  const [turn, setTurn] = useState(null)
  const pageTitles = ['The wish', 'Our story', 'A little quiz', 'Our dance', 'A song for you', 'A letter', 'One last wish']
  const canContinue = page !== 0 && (page !== 2 || hearts >= 3)
  const turnTo = (destination, resetHearts = false) => {
    if (turn || destination === page) return
    setTurn({ from: page, to: destination, direction: destination > page ? 'forward' : 'backward', resetHearts })
  }
  const finishTurn = (event) => {
    if (event && event.target !== event.currentTarget) return
    setPage(turn.to)
    if (turn.resetHearts) setHearts(0)
    setTurn(null)
  }
  useEffect(() => {
    if (!turn) return undefined
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => {
      setPage(turn.to)
      if (turn.resetHearts) setHearts(0)
      setTurn(null)
    }, reducedMotion ? 80 : 1100)
    return () => window.clearTimeout(timer)
  }, [turn])
  const renderPage = (index, isActive = false) => {
    if (index === 0) return <section className="page-face page-front"><Page1Cake onNext={() => turnTo(1)} /></section>
    if (index === 1) return <Page2Story />
    if (index === 2) return <Page3Quiz hearts={hearts} onHeart={() => setHearts((value) => Math.min(5, value + 1))} />
    if (index === 3) return <Page4Dance />
    if (index === 4) return <Page5Song />
    if (index === 5) return <Page6Letter isActive={isActive} />
    return <Page7Wish onReplay={() => turnTo(0, true)} />
  }

  return (
    <div className="birthday-experience">
      <header className="experience-heading">
        <span className="experience-mark">A LITTLE KEEPSAKE</span>
        <span className="experience-count">{String(page + 1).padStart(2, '0')} <i>/</i> 07</span>
      </header>

      <div className="book-shell">
        <div className="book-cover" aria-hidden="true" />
        <main className="book" aria-label={`Birthday keepsake: ${pageTitles[page]}`}>
          <div className="page-underlay" aria-hidden={Boolean(turn)} inert={Boolean(turn)}>
            {renderPage(turn ? turn.to : page, !turn && page === 5)}
          </div>
          {turn && (
            <div className={`turn-sheet ${turn.direction}`} onAnimationEnd={finishTurn}>
              <div className="turn-front">{renderPage(turn.from)}</div>
              <div className="turn-back" aria-hidden="true">
                <span className="turn-back-ornament">♡</span>
                <span className="turn-back-rule" />
                <small>A LITTLE KEEPSAKE</small>
              </div>
            </div>
          )}
        </main>
      </div>

      <nav className="page-navigation" aria-label="Keepsake pages">
        <button className="nav-arrow" type="button" aria-label="Previous page" disabled={page === 0 || Boolean(turn)} onClick={() => turnTo(page - 1)}>
          <span aria-hidden="true">←</span>
        </button>
        <div className="page-dots">
          {pageTitles.map((title, index) => (
            <button
              key={title}
              type="button"
              className={`page-dot${page === index ? ' current' : ''}`}
              aria-label={`Page ${index + 1}: ${title}`}
              aria-current={page === index ? 'step' : undefined}
              disabled={index > page || Boolean(turn)}
              onClick={() => turnTo(index)}
            />
          ))}
        </div>
        {page > 0 && page < 6 && (
          <button className="nav-arrow" type="button" aria-label={page === 2 && hearts < 3 ? 'Light three hearts to continue' : 'Next page'} disabled={Boolean(turn) || (page === 2 ? hearts < 3 : !canContinue)} onClick={() => turnTo(page + 1)}>
            <span aria-hidden="true">→</span>
          </button>
        )}
        {page === 6 && <span className="nav-finale">THE END, WITH LOVE</span>}
      </nav>
    </div>
  )
}
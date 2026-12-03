import { useState } from 'react'
import { QUIZ_QUESTIONS } from '../config.js'

const sweetReactions = ['Close enough, cutie. Try another! 😘', 'The confidence was adorable. One more? 😊', 'Nope, but you still get a kiss. Keep going! 💋']

function playAnswerFeedback(isCorrect) {
  if (!isCorrect && 'vibrate' in navigator) navigator.vibrate([120])

  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return

  try {
    const audioContext = new AudioContextClass()
    const oscillator = audioContext.createOscillator()
    const volume = audioContext.createGain()
    const now = audioContext.currentTime
    const duration = isCorrect ? 0.24 : 0.2

    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(isCorrect ? 620 : 230, now)
    if (isCorrect) oscillator.frequency.exponentialRampToValueAtTime(880, now + 0.12)
    volume.gain.setValueAtTime(0.0001, now)
    volume.gain.exponentialRampToValueAtTime(0.12, now + 0.025)
    volume.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    oscillator.connect(volume)
    volume.connect(audioContext.destination)
    oscillator.start(now)
    oscillator.stop(now + duration)
    oscillator.onended = () => audioContext.close()
  } catch {
    // Audio feedback is optional; the visual reaction remains available.
  }
}

export default function Page3Quiz({ hearts, onHeart }) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [reaction, setReaction] = useState('')
  const [reactionType, setReactionType] = useState('')
  const [reactionKey, setReactionKey] = useState(0)
  const [solvedQuestions, setSolvedQuestions] = useState(() => Array(QUIZ_QUESTIONS.length).fill(false))
  const question = QUIZ_QUESTIONS[questionIndex]

  const answer = (choiceIndex) => {
    const isCorrect = choiceIndex === question.answer
    playAnswerFeedback(isCorrect)

    if (isCorrect && !solvedQuestions[questionIndex]) {
      onHeart()
      setSolvedQuestions((current) => current.map((solved, index) => index === questionIndex ? true : solved))
      setReaction('You know us so well. A heart for you! 💖')
      setReactionType('correct')
    } else if (isCorrect) {
      setReaction('This one is already glowing. Still got it! ✨')
      setReactionType('correct')
    } else {
      setReaction(sweetReactions[questionIndex % sweetReactions.length])
      setReactionType('wrong')
    }
    setReactionKey((key) => key + 1)
    setQuestionIndex((index) => Math.min(index + 1, QUIZ_QUESTIONS.length - 1))
  }

  const goBack = () => {
    setQuestionIndex((index) => Math.max(index - 1, 0))
    setReaction('')
    setReactionType('')
  }

  return (
    <section className="quiz-page page-face">
      <p className="page-kicker">No pressure, just us</p>
      <h1>A little quiz <span aria-hidden="true">💕</span></h1>
      <div className="quiz-hearts" aria-label={`${hearts} of 5 hearts lit`}>
        {Array.from({ length: 5 }, (_, index) => <span className={index < hearts ? 'lit' : ''} key={index} aria-hidden="true">♥</span>)}
      </div>
      <p className="quiz-progress">Question {questionIndex + 1} of 5</p>
      <h2 className="quiz-prompt">{question.prompt}</h2>
      <div className="quiz-choices">
        {question.choices.map((choice, index) => <button className="quiz-choice" type="button" key={choice} onClick={() => answer(index)}>{choice}</button>)}
      </div>
      <div className="quiz-question-nav">
        <button className="quiz-back" type="button" onClick={goBack} disabled={questionIndex === 0}>← Previous question</button>
        <span>{solvedQuestions.filter(Boolean).length} answered with love</span>
      </div>
      <p key={reactionKey} className={`quiz-reaction${reactionType ? ` ${reactionType}` : ''}${reaction ? ' has-reaction' : ''}`} aria-live="polite">
        {reaction || 'Pick whichever feels right 💗'}
      </p>
      <p className="quiz-unlock">{hearts >= 3 ? 'Three hearts! Your next page is ready 💝' : `${3 - hearts} more ${3 - hearts === 1 ? 'heart' : 'hearts'} to open the next page ❤️`}</p>
    </section>
  )
}
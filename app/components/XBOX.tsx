import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { generateQuestions } from '~/utils/quiz'

const scoreMessages = {
  beginner: [
    "The journey has officially begun!",
    "A little more exploring and you’ve got this.",
    "The map is starting to make sense!",
  ],
  developing: [
    "You’re getting your bearings! 🧭",
    "Halfway to becoming a geography pro.",
    "The world is starting to look familiar.",
  ],
  progressing: [
    "Not bad! Your inner explorer is showing.",
    "You’re finding your way around!",
    "The map is becoming your playground.",
  ],
  strong: [
    "Now that’s some serious geography!",
    "The world is looking pretty familiar to you.",
    "You’re getting dangerously good at this 👀",
  ],
  almostPerfect: [
    "Almost perfect. The map fears you.",
    "So close to total domination 🌎",
    "One tiny step from perfection!",
  ],
  perfect: [
    "World-class performance! 🌎🏆",
    "You know your way around the world!",
    "Perfect score. Geography legend unlocked. 🔓",
    "The world is officially yours. 🌍",
    "Okay, geography genius. We see you. 😎",
  ],
}

const XBOX = ({featuredCountry}: {featuredCountry: any}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedOption, setSelectedOption] = useState("")
  const [isCorrect, setIsCorrect] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)
  const questions= React.useMemo(() => {
     return generateQuestions(featuredCountry)
  }, [featuredCountry]);

  const currentQuestion = questions[currentQuestionIndex]

  const handleSubmit = () => {
    if (!selectedOption || !currentQuestion) return

    if (selectedOption === currentQuestion.answer) {
      setIsCorrect(true)
      setCorrectAnswers((currentScore) => currentScore + 1)
    } else {
      setIsCorrect(false)
      setHasFailed(true)
    }

    setHasSubmitted(true)
  }

  const handleNextQuestion = () => {
    setCurrentQuestionIndex((index) => index + 1)
    setSelectedOption("")
    setIsCorrect(false)
    setHasSubmitted(false)
  }

  const isComplete = hasFailed || currentQuestionIndex >= questions.length
  const score = correctAnswers
  const percentage = questions.length
    ? Math.round((score / questions.length) * 100)
    : 0
  const randomMessage = React.useMemo(() => {
    const messageSet =
      percentage === 100
        ? scoreMessages.perfect
        : percentage >= 91
          ? scoreMessages.almostPerfect
          : percentage >= 71
            ? scoreMessages.strong
            : percentage >= 51
              ? scoreMessages.progressing
              : percentage >= 31
                ? scoreMessages.developing
                : scoreMessages.beginner

    return messageSet[Math.floor(Math.random() * messageSet.length)]
  }, [percentage])

  useEffect(() => {
    const card = cardRef.current
   

    if (!card) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.2 })

    observer.observe(card)

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={cardRef} className="relative flex flex-col lg:flex-row w-full h-[50rem] overflow-hidden bg-gray-800 text-white rounded-lg shadow-md mt-22 p-8">
      <div className={`xbox__image absolute inset-0 z-10 flex items-center justify-center overflow-hidden md:mr-10${isVisible ? ' is-visible' : ''}`}>
        <img src={featuredCountry.flags['png']} alt="Country Flag" className="h-full w-full object-cover" />
      </div>
      <div className={`xbox__content relative z-0 flex w-full flex-col px-12 md:ml-[50%] md:w-1/2${isVisible ? ' is-visible' : ''}`}>
        {isComplete ? (
          <div className="flex h-full flex-col items-center overflow-y-auto py-8">
            <div className="mx-auto mt-8 flex h-48 w-48 flex-col items-center justify-center rounded-full bg-slate-700">
              <p className={`text-6xl font-bold ${percentage === 100 ? "text-green-400" : "text-red-500"}`}>
                {percentage}%
              </p>
              {/* <p className="text-2xl text-slate-300">{score}/{questions.length}</p> */}
            </div>
            <p className="mt-8 text-center text-3xl font-bold">
              {randomMessage}
            </p>
            <Link
              to={`/countries/${encodeURIComponent(featuredCountry.name)}`}
              className="mt-8 rounded bg-blue-500 px-4 py-2 text-center font-bold text-white hover:bg-blue-700 no-underline"
            >
              Unlock {featuredCountry.name}
            </Link>
          </div>
        ) : currentQuestion ? (
          <div>
            <h3 className="text-4xl font-bold">{currentQuestion.question}</h3>
            <div className="mt-4 flex flex-col gap-3">
              {currentQuestion.options.map((option: string) => (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-4 py-4 text-2xl ${
                    hasSubmitted && option === currentQuestion.answer
                      ? "bg-green-600" : hasSubmitted && selectedOption === option ? "bg-red-600"
                      : "bg-gray-700 hover:bg-gray-600"
                  }`}
                >
                  <input
                    type="radio"
                    className="form-radio h-5 w-5 text-blue-600"
                    name={`quiz-answer-${currentQuestionIndex}`}
                    checked={selectedOption === option}
                    disabled={hasSubmitted}
                    onChange={() => setSelectedOption(option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
              <div className="flex flex-col gap-4 items-center justify-center mt-4"> 
                { !hasSubmitted && <button
                type="button"
                className="btn bg-blue-500 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!selectedOption || isCorrect}
                onClick={handleSubmit}
              >
                Submit
              </button>}
              {hasSubmitted && (
                <button
                  type="button"
                  className="cursor-pointer btn"
                  onClick={handleNextQuestion}
                >
                  Next Question
                </button>
              )}
              </div>
             
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}


export default XBOX
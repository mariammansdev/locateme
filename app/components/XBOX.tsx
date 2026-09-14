import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { generateQuestions } from '~/utils/quiz'

const XBOX = ({featuredCountry}: {featuredCountry: any}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedOption, setSelectedOption] = useState("")
  const [isCorrect, setIsCorrect] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [hasFailed, setHasFailed] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const questions= React.useMemo(() => {
     return generateQuestions(featuredCountry)
  }, [featuredCountry]);

  const currentQuestion = questions[currentQuestionIndex]

  const handleSubmit = () => {
    if (!selectedOption || !currentQuestion) return

    if (selectedOption === currentQuestion.answer) {
      setIsCorrect(true)
    } else {
      setIsCorrect(false)
      setHasFailed(true)
    }
  }

  const handleNextQuestion = () => {
    setCurrentQuestionIndex((index) => index + 1)
    setSelectedOption("")
    setIsCorrect(false)
  }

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
        {hasFailed ? (
          <div className="flex flex-col gap-4">
            <p className="text-2xl font-bold">
              Incorrect answer. Would you like to learn more about {featuredCountry.name}?
            </p>
            <Link
              to={`/countries/${encodeURIComponent(featuredCountry.name)}`}
              className="rounded bg-blue-500 px-4 py-2 text-center font-bold text-white hover:bg-blue-700"
            >
              Go to country page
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
                    isCorrect && selectedOption === option
                      ? "bg-green-600" : hasFailed && selectedOption === option? "bg-red-600"
                      : "bg-gray-700 hover:bg-gray-600"
                  }`}
                >
                  <input
                    type="radio"
                    className="form-radio h-5 w-5 text-blue-600"
                    name={`quiz-answer-${currentQuestionIndex}`}
                    checked={selectedOption === option}
                    disabled={isCorrect}
                    onChange={() => setSelectedOption(option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
              <div className="flex flex-col gap-4 items-center justify-center mt-4"> 
                { !isCorrect && <button
                type="button"
                className="btn bg-blue-500 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={!selectedOption || isCorrect}
                onClick={handleSubmit}
              >
                Submit
              </button>}
              {isCorrect && (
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
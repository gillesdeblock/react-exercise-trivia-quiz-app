import type { Answer } from '../types/Answer'
import questions from '../data/questions.json'
import Question from './Question'
import Card from './Card'
import AnswersReducer from '../reducers/AnswersReducer'
import { useReducer, useState } from 'react'

function Quiz() {
    const [index, setIndex] = useState(0)
    const [answerShown, setAnswerShown] = useState(false) 
    const [answers, dispatch] = useReducer(AnswersReducer, [])
    
    const question = questions[index]
    const score = answers.filter(answer => answer.given === answer.expected).length
    const completed = !question

    const onNext = () => {
        setIndex(index + 1)
        setAnswerShown(false)
    }
    const onAnswer = (answer: Answer) => {
        dispatch({ type: 'add', answer })
        setAnswerShown(true)
    }
    const onComplete = () => {
        setIndex(-1)
        setAnswerShown(true)
    }
    const onTryAgain = () => {
        setIndex(0)
        setAnswerShown(false)
        dispatch({ type: 'reset' })
    }

    return (
        <div className="absolute-center">
            <Card>
                {completed ? (
                    <QuizResult answers={answers} onTryAgain={onTryAgain}></QuizResult>
                ) : (
                    <>
                        <div className="flex justify-between mb-2">
                            <span>Score: <span className="font-bold">{score}</span></span>
                            <span>Question <span className="font-semibold">{index + 1}</span> of <span className="font-semibold">{questions.length}</span></span>
                        </div>
                        <Question
                            key={index}
                            question={question}
                            answered={answerShown}
                            onAnswer={onAnswer}
                        ></Question>
                        {
                            answerShown && <QuizActions
                                onNext={onNext}
                                onComplete={onComplete}
                                lastQuestion={!questions[index + 1]}
                            ></QuizActions>
                        }
                    </>
                )}
            </Card>
        </div>
    )
}

function QuizActions({ onNext, onComplete, lastQuestion }: { onNext: () => void, onComplete: () => void, lastQuestion: boolean }) {
    return (
        <div className="flex justify-center">
            {lastQuestion ? (
                <button className="button" onClick={onComplete}>Show results</button>
            ) : (
                <button className="button" onClick={onNext}>Next question</button>
            )}
        </div>
    )
}

function QuizResult({ answers, onTryAgain }: { answers: Answer[], onTryAgain: () => void }) {
    const correctAnswers = answers.filter(answer => answer.given === answer.expected)
    const isCompletelyCorrect = correctAnswers.length === answers.length

    return (isCompletelyCorrect ? (
        <div>You have answered all questions correctly. Well done!</div>
    ) : (
        <div className="flex flex-col gap-2 justify-between">
            <div>You have answered {correctAnswers.length} out of {answers.length} correctly. Do you want to try again?</div>
            <button className="button self-center" onClick={onTryAgain}>Try again</button>
        </div>
    ))
}

export default Quiz;
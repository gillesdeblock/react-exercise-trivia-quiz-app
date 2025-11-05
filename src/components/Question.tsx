import type { Answer } from '../types/Answer'
import type { Question, QuestionOptionStatus } from '../types/Question'
import type { ReactNode } from 'react'
import { useState } from 'react'
import { v4 as uuid } from 'uuid'

interface QuestionProps {
    question: Question
    answered: boolean
    onAnswer: (answer: Answer) => void
}

interface QuestionOptionProps {
    children: ReactNode
    status: QuestionOptionStatus
    disabled: boolean
    onClick: Function
}

function QuestionComponent({ question, answered, onAnswer }: QuestionProps ) {
    const { description, options, answer } = question;
    const [index, setIndex] = useState(0);

    const isSelected = (option: string) => options[index] === option;

    const getStatus = (option: string): QuestionOptionStatus => {
        if (!answered) {
            return isSelected(option) ? 'selected' : 'unselected'
        } else if (isSelected(option)) {
            return option === answer ? 'correct' : 'incorrect'
        }
        return option === answer ? 'correct' : 'unselected'
    }

    const onConfirm = () => onAnswer({
        id: uuid(),
        given: options[index],
        expected: question.answer,
    })
    
    return (
        <>
            <div className="text-lg font-semibold mb-4">{description}</div>
            <div className="grid grid-cols-2 gap-4 mb-4">
                {
                    options.map((option, idx) => (
                        <QuestionOption
                            key={idx}
                            status={getStatus(option)}
                            disabled={answered}
                            onClick={() => setIndex(idx)}
                        >
                            {option}
                        </QuestionOption>
                    ))
                }
            </div>
            {
                !answered && <div className="flex justify-center">
                    <button className="button" onClick={onConfirm}>Confirm</button>
                </div>
            }
        </>
    )
}

function QuestionOption({ children, status = 'unselected', disabled, onClick }: QuestionOptionProps) {
    let className = `px-4 py-2 border`
    if (!disabled) {
        className += ' hover:cursor-pointer'
    }

    switch (status) {
        case 'incorrect': className += ' bg-red-500 text-white font-semibold'; break;
        case 'correct': className += ' bg-green-500 text-white font-semibold'; break;
        case 'selected': className += ' bg-slate-200 hover:bg-slate-300 font-semibold'; break;
        case 'unselected': default: className += ' bg-slate-50 hover:bg-slate-100 active:bg-slate-200'; break;
    }

    const onSelect = () => {
        if (!disabled) {
            onClick()
        }
    }

    return (
        <div className={className} onClick={onSelect}>
            {children}
        </div>
    )
}

export default QuestionComponent;
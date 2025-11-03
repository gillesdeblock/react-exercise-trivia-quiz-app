import { useState, type ReactNode } from "react";

interface QuestionProps {
    question: string
    options: string[]
    answer: string
    onCorrectAnswer: Function
}

interface QuestionOptionProps {
    children: ReactNode
    mode: QuestionOptionMode
    onClick: Function
}

type QuestionOptionMode = 'unselected' | 'selected' | 'incorrect' | 'correct'

const getStyleByMode = (mode: QuestionOptionMode) => {
    switch (mode) {
        case 'incorrect': return 'bg-red-500 text-white font-semibold';
        case 'correct': return 'bg-green-500 text-white font-semibold';
        case 'selected': return 'bg-slate-200 hover:bg-slate-300 font-semibold';
        case 'unselected': default: return 'bg-slate-50 hover:bg-slate-100 active:bg-slate-200';
    }
}

function Question({ question, options, answer, onCorrectAnswer }: QuestionProps) {
    const [index, setIndex] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const isCorrectAnswer = options[index] === answer;

    const getOptionMode = (option: string): QuestionOptionMode => {
        const isSelected = options[index] === option;
        const isCorrect = option === answer;
        if (showResult && isCorrect) {
            return 'correct';
        } else if (showResult && !isCorrect && isSelected) {
            return 'incorrect';
        } else if (isSelected) {
            return 'selected';
        }
        return 'unselected';
    }

    const onConfirm = () => {
        setShowResult(true);
        if (isCorrectAnswer) onCorrectAnswer();
    }
    
    return (
        <>
            <div className="text-lg font-semibold mb-4">{question}</div>
            <div className="grid grid-cols-2 gap-4 mb-4">
                {
                    options.map((option, idx) => (
                        <QuestionOption
                            key={idx}
                            mode={getOptionMode(option)}
                            onClick={() => setIndex(idx)}
                        >
                            {option}
                        </QuestionOption>
                    ))
                }
            </div>
            <div className="flex justify-center">
                {!showResult && <button
                    className="border px-4 py-2 bg-blue-400 hover:bg-blue-500 active:bg-blue-600 text-white font-bold"
                    onClick={onConfirm}
                >
                    Confirm
                </button>}
            </div>
        </>
    )
}

function QuestionOption({ children, mode = 'unselected', onClick }: QuestionOptionProps) {
    return (
        <div className={`px-4 py-2 border hover:cursor-pointer ${getStyleByMode(mode)}`} onClick={() => onClick()}>
            {children}
        </div>
    )
}

export default Question;
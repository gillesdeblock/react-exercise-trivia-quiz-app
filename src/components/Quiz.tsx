import questions from '../data/questions.json';

import { useState } from 'react';
import Question from './Question';
import Card from './Card';

function Quiz() {
    const [index, setIndex] = useState(0);
    const [score, setScore] = useState(0);
    const { question, options, answer } = questions[index];

    const onCorrectAnswer = () => setScore(score + 1);

    return (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Card>
                <div className="flex justify-between mb-2">
                    <span>Score: <span className="font-bold">{score}</span></span>
                    <span>Question <span className="font-semibold">{index + 1}</span> of <span className="font-semibold">{questions.length}</span></span>
                </div>
                <Question
                    question={question}
                    options={options}
                    answer={answer}
                    onCorrectAnswer={onCorrectAnswer}
                ></Question>
            </Card>
        </div>
    )
}

export default Quiz;
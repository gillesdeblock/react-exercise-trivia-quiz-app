import type { Answer } from '../types/Answer'

export type AnswersReducerActionType = 'add' | 'remove' | 'reset';

export type AnswersReducerAction = {
    type: AnswersReducerActionType
    id?: string
    answer?: Answer
}

function AnswersReducer(answers: Answer[], action: AnswersReducerAction) {
    switch (action.type) {
        case 'add': {
            if (!action.answer) {
                return answers
            }
            return answers.filter(answer => answer.id !== action.answer?.id).concat(action.answer)
        }
        case 'remove': {
            if (!action.id) {
                return answers
            }
            return answers.filter(answer => answer.id !== action.id)
        }
        case 'reset': {
            return []
        }
        default: {
            throw new Error('Action not supported: ' + action.type)
        }
    }
}

export default AnswersReducer
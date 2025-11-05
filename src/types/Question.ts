export interface Question {
    description: string
    answer: string
    options: string[]
}

export type QuestionOptionStatus = 'unselected' | 'selected' | 'incorrect' | 'correct'

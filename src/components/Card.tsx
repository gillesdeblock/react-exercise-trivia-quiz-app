import type { ReactNode } from 'react';

interface CardProps {
    children?: ReactNode
}

function Card({ children }: CardProps) {
    return (
        <div className="p-8 bg-white border rounded shadow">
            {children}
        </div>
    )
}

export default Card;
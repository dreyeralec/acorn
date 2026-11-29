"use client"

interface ButtonProp {
    label: string
    style: string
    onClick: () => void
}

export default function Button({ label, style, onClick }: ButtonProp) {
    return (
        <button
            onClick={onClick}
            className={style}
        >
            {label}
        </button>
    )
}
"use client"

interface ButtonProp {
    label: string
    style: string
    onClick: () => void
}

export const styleType = {
    save: "p-2 px-3 bg-green-500 rounded font-bold cursor-pointer hover:bg-green-400",
    default: "p-2 px-3 bg-orange-400 rounded font-bold cursor-pointer hover:bg-orange-300",
    close: "p-2 px-3 bg-red-500 rounded font-bold cursor-pointer hover:bg-red-400"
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
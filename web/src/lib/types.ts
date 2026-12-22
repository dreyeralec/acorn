export type Config = {
    id: number
    key: string
    value: string | number
    description: string
}

export type WakeUp = {
    id: number
    hour: number
    minute: number
    second: number
    type: string
}

export type ErrorState = {
    open: boolean
    message: string
}

export type Trade = {
    id: number
    ticker: string
    quantity: number
    price: number
    action: "BUY" | "SELL"
    performed: boolean
    created: Date
}
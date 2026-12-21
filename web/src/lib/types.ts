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
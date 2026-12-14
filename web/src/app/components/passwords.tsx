"use client"

import Button from "./button"

interface PasswordMenuParam {
    close: () => void
}

export default function PasswordMenu({ close }: PasswordMenuParam) {
    return (
        <div
            className=""
        >
            Password menu
            <Button label="Close" style="" onClick={close}/>
        </div>
    )
}

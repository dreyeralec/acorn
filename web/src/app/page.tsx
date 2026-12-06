"use client"

import { useState } from "react"
import ConfigMenu from "./components/config"
import PasswordMenu from "./components/passwords"
import Button from "./components/button"

export default function Home() {
    const [passwordOpen, setPasswordOpen] = useState<boolean>(false)
    const [configOpen, setConfigOpen] = useState<boolean>(false)

    return (
        <div
            className=""
        >
            <Button label="Passwords" style="" onClick={() => setPasswordOpen(true)}/>
            <Button label="Config" style="" onClick={() => setConfigOpen(true)}/>
            {configOpen && <ConfigMenu close={() => setConfigOpen(false)}/>}
            {passwordOpen && <PasswordMenu close={() => setPasswordOpen(false)}/>}
        </div>
    )
}

//Orange and white/offwhite/grey for the color scheme
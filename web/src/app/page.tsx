"use client"

import { useState } from "react"
import ConfigMenu from "./components/config"
import PasswordMenu from "./components/passwords"
import Button, { styleType } from "./components/button"
import { ErrorState } from "../lib/types"
import ErrorCard from "./components/error-card"

export default function Home() {
    const [passwordOpen, setPasswordOpen] = useState<boolean>(false)
    const [configOpen, setConfigOpen] = useState<boolean>(false)
    const [error, setError] = useState<ErrorState>()

    return (
        <div>
            <Button label="Passwords" style={styleType.default} onClick={() => setPasswordOpen(true)}/>
            <Button label="Config" style={styleType.default} onClick={() => setConfigOpen(true)}/>
            {configOpen && <ConfigMenu close={() => setConfigOpen(false)} setError={setError}/>}
            {passwordOpen && <PasswordMenu close={() => setPasswordOpen(false)}/>}
            {error?.open && <ErrorCard message={error.message} setError={setError}/>}
        </div>
    )
}
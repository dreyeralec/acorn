"use client"

import { useState } from "react"
import ConfigMenu from "./components/config"
import PasswordMenu from "./components/passwords"
import Button, { styleType } from "./components/button"
import { ErrorState } from "../lib/types"
import ErrorCard from "./components/error-card"
import ViewTrades from "./components/view-trades"

export default function Home() {
    const [passwordOpen, setPasswordOpen] = useState<boolean>(false)
    const [configOpen, setConfigOpen] = useState<boolean>(false)
    const [error, setError] = useState<ErrorState>()

    return (
        <div className="flex h-screen flex-col bg-gray-50">
            <header className="flex items-center justify-between border-b-2 border-orange-500 bg-white px-6 py-4 shadow-sm">
                <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
                <div className="flex gap-2">
                    <Button label="Passwords" style={styleType.default} onClick={() => setPasswordOpen(true)}/>
                    <Button label="Config" style={styleType.default} onClick={() => setConfigOpen(true)}/>
                </div>
            </header>

            <main className="flex min-h-0 flex-1 justify-center p-6">
                <div className="w-full max-w-5xl overflow-y-auto rounded-lg">
                    <ViewTrades setError={setError}/>
                </div>
            </main>

            {configOpen && <ConfigMenu close={() => setConfigOpen(false)} setError={setError}/>}
            {passwordOpen && <PasswordMenu close={() => setPasswordOpen(false)}/>}
            {error?.open && <ErrorCard message={error.message} setError={setError}/>}
        </div>
    )
}
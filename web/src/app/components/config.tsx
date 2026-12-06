"use client"

import Button from "./button"
import { useState, useEffect } from "react"
import { AppConfig, Config } from "@/src/lib/types"

interface ConfigMenuParam {
    close: () => void
}

export default function ConfigMenu({ close }: ConfigMenuParam) {
    const [configFile, setConfigFile] = useState<AppConfig>()

    const fetchConfig = async () => {
        try {
            const response = await fetch("/api/config")

            if (!response.ok) {
                throw new Error(`Http error ${response.status}`)
            }

            const data = await response.json()

            console.log(data)

            setConfigFile(data)
        } catch (error) {
            console.error("Failed to fetch config:", error)
        }
    }

    useEffect(() => {
        fetchConfig()
    }, [])

    return (
        <div
            className=""
        >
            Config menu
            <Button label="Close" style="" onClick={close}/>

            <div
                className="flex flex-grid"
            >
                {configFile?.config.map((c: Config) => (
                    <div 
                        key={c.id}
                        className="flex flex-col rounded border-1 w-fit p-2"
                    >
                        <p>Key: {c.key}</p>
                        <p>Value: {c.value}</p>
                        <p>Desc: {c.description}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
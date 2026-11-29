"use client"

import Button from "./button"
import { useState } from "react"

interface ConfigMenuParam {
    close: () => void
}

// were going to want to store config in the database not in a file like this

export default function ConfigMenu({ close }: ConfigMenuParam) {
    const [configFile, setConfigFile] = useState<JSON>()

    const fetchConfig = async () => {
        const response = await fetch("/api/config")

        // does config file need to be stored in state?
        //const config = await response.json()
        //setConfigFile(config)
        return await response.json()
    }

    const writeConfig = async (configFile: JSON) => {
        await fetch("/api/config", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(configFile)
        })
    }

    const renderConfig = async () => {
        const config = await fetchConfig()

        return (
            <div>
                {config.map((key: number, obj: JSON) => {
                    
                })}
            </div>
        )
    }

    return (
        <div
            className=""
        >
            Config menu
            <Button label="Close" style="" onClick={close}/>
        </div>
    )
}
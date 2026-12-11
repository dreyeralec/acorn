"use client"

import Button from "./button"
import { useState, useEffect } from "react"
import { Config, WakeUp} from "@/src/lib/types"
import ConfigCard from "./config-card"
import WakeUpCard from "./wake-up-card"

interface ConfigMenuParam {
    close: () => void
}

export default function ConfigMenu({ close }: ConfigMenuParam) {
    const [configFile, setConfigFile] = useState<Config[]>([])
    const [wakeUpFile, setWakeUpFile] = useState<WakeUp[]>([])
    const [stagedConfigChanges, setStagedConfigChanges] = useState<Config[]>([])
    const [stagedWakeUpChanges, setStagedWakeUpChanges] = useState<WakeUp[]>([])

    const fetchConfig = async () => {
        try {
            const response = await fetch("/api/config")

            if (!response.ok) {
                throw new Error(`Http error ${response.status}`)
            }

            const data = await response.json()  

            setConfigFile(data.config)
        } catch (error) {
            console.error("Failed to fetch config: ", error)
        }
    }

    const fetchWakeUps = async () => {
        try {
            const response = await fetch("/api/wake_ups")

            if (!response.ok) {
                throw new Error(`Http error ${response.status}`)
            }

            const data = await response.json()  

            setWakeUpFile(data.wake_ups)
        } catch (error) {
            console.error("Failed to fetch wake ups: ", error)
        }
    }

    const saveConfigChanges = async () => {
        if (stagedConfigChanges.length == 0) 
            return close()

        try {
            const response = await fetch("/api/config", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(stagedConfigChanges)
            })

            if (!response.ok) {
                throw new Error(`Http error: ${response.status}`)
            }
        } catch (error) {
            console.error("Failed to save config: ", error)
        }
    }

    const saveWakeUpChanges = async () => {
        if (stagedWakeUpChanges.length == 0) 
            return close()

        try {
            const response = await fetch("/api/wake_ups", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(stagedWakeUpChanges)
            })

            if (!response.ok) {
                throw new Error(`Http error: ${response.status}`)
            }
        } catch (error) {
            console.error("Failed to save wake ups: ", error)
        }
    }

    const saveChanges = async () => {
        await saveConfigChanges()
        await saveWakeUpChanges()
        close()
    }

    useEffect(() => {
        fetchConfig()
        fetchWakeUps()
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
                {configFile.map((c: Config) => (
                    <ConfigCard key={c.id} data={c} stagedChanges={stagedConfigChanges}setStagedChanges={setStagedConfigChanges}/>
                ))}
                {wakeUpFile.map((w: WakeUp) => (
                    <WakeUpCard key={w.id} data={w} stagedChanges={stagedWakeUpChanges} setStagedChanges={setStagedWakeUpChanges}/>
                ))}
            </div>

            <Button label="Save" style="" onClick={saveChanges}/>
        </div>
    )
}
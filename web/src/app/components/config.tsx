"use client"

import Button, { styleType } from "./button"
import { useState, useEffect } from "react"
import { Config, ErrorState, WakeUp } from "@/src/lib/types"
import ConfigCard from "./config-card"
import WakeUpCard from "./wake-up-card"

interface ConfigMenuParam {
    close: () => void
    setError: (e: ErrorState) => void
}

export default function ConfigMenu({ close, setError }: ConfigMenuParam) {
    const [configFile, setConfigFile] = useState<Config[]>([])
    const [wakeUpFile, setWakeUpFile] = useState<WakeUp[]>([])
    const [stagedConfigChanges, setStagedConfigChanges] = useState<Config[]>([])
    const [stagedWakeUpChanges, setStagedWakeUpChanges] = useState<WakeUp[]>([])

    const fetchConfig = async () => {
        try {
            const response = await fetch("/api/config")

            if (!response.ok) {
                setError({message: `API returned ${response.status}`, open: true})
            }

            const data = await response.json()  

            setConfigFile(data.config)
        } catch (error) {
            console.error("Failed to fetch config: ", error)
            setError({message: "Failed to fetch config", open: true})
        }
    }

    const fetchWakeUps = async () => {
        try {
            const response = await fetch("/api/wake_ups")

            if (!response.ok) {
                setError({message: `API returned ${response.status}`, open: true})
            }

            const data = await response.json()  

            setWakeUpFile(data.wake_ups)
        } catch (error) {
            console.error("Failed to fetch wake ups: ", error)
            setError({message: "Failed to fetch wake ups", open: true})
        }
    }

    const saveConfigChanges = async () => {
        try {
            const response = await fetch("/api/config", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(stagedConfigChanges)
            })

            if (!response.ok) {
                setError({message: `API returned ${response.status}`, open: true})
            }
        } catch (error) {
            console.error("Failed to save config: ", error)
            setError({message: "Failed to save config", open: true})
        }
    }

    const saveWakeUpChanges = async () => {
        if (stagedWakeUpChanges.filter((w) => w.type !== "trade" && w.type !== "analysis").length > 0) {
            return console.error("Type must be 'trade' or 'analysis'")
        }

        try {
            const response = await fetch("/api/wake_ups", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(stagedWakeUpChanges)
            })

            if (!response.ok) {
                setError({message: `API returned ${response.status}`, open: true})
            }
        } catch (error) {
            console.error("Failed to save wake ups: ", error)
            setError({message: "Failed to save wake ups", open: true})
        }
    }

    const saveChanges = async () => {
        if (stagedWakeUpChanges.length == 0 && stagedConfigChanges.length == 0) {
            return close()
        }

        await saveConfigChanges()
        await saveWakeUpChanges()
        
        close()
    }

    useEffect(() => {
        fetchConfig()
        fetchWakeUps()
    }, [])

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4">
            <div className="flex max-h-[90vh] w-full max-w-5xl flex-col rounded-xl border border-gray-200 bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
                    <h2 className="text-lg font-semibold text-gray-900">Config menu</h2>
                    <Button label="Close" style={styleType.close} onClick={close}/>
                </div>

                <div className="flex flex-col gap-8 overflow-y-auto bg-gray-50 p-6">
                    <section className="flex flex-col gap-3">
                        <h3 className="border-b-2 border-orange-500 pb-1 text-sm font-semibold uppercase tracking-wide text-gray-700">
                            General config
                        </h3>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {configFile?.map((c: Config) => (
                                <ConfigCard 
                                    key={c.id} 
                                    data={c} 
                                    stagedChanges={stagedConfigChanges} 
                                    setStagedChanges={setStagedConfigChanges}
                                />
                            ))}
                        </div>
                    </section>

                    <section className="flex flex-col gap-3">
                        <h3 className="border-b-2 border-orange-500 pb-1 text-sm font-semibold uppercase tracking-wide text-gray-700">
                            Wake up times
                        </h3>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {wakeUpFile?.map((w: WakeUp) => (
					            <WakeUpCard 
                                    key={w.id} 
                                    data={w} 
                                    stagedChanges={stagedWakeUpChanges} 
                                    setStagedChanges={setStagedWakeUpChanges}
                                />
				            ))}
                        </div>
                    </section>
                </div>

                <div className="flex justify-end border-t border-gray-200 px-6 py-4">
                    <Button label="Save" style={styleType.save} onClick={saveChanges}/>
                </div>
            </div>
        </div>
    )
}

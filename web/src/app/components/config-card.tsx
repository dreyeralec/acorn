"use client"

import { Config } from "@/src/lib/types"

interface ConfigCardParam {
    data: Config
    stagedChanges: Config[]
    setStagedChanges: (updater: (prev: Config[]) => Config[]) => void
}

export default function ConfigCard({ data, stagedChanges, setStagedChanges }: ConfigCardParam) {
    const display = stagedChanges.find((s) => s.id === data.id) ?? data

    const update = (patch: Partial<Config>) =>
        setStagedChanges((prev) => {
            const current = prev.find((s) => s.id === data.id) ?? data
            return [
                ...prev.filter((s) => s.id !== data.id),
                { ...current, ...patch },
            ]
        })

    return (
        <div 
            className="flex flex-col rounded border-1 w-fit p-2"
        >
            <p>Key: {data.key}</p>
            <p>Desc: {data.description}</p>
            <p>Value: 
                <input type="text" value={display.value}
                    onChange={(e) => update({ value: e.target.value })}/>
            </p>
        </div>
    )
}
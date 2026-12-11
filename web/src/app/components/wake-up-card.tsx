"use client"

import { WakeUp } from "@/src/lib/types"

interface WakeUpCardParam {
    data: WakeUp
    stagedChanges: WakeUp[]
    setStagedChanges: (updater: (prev: WakeUp[]) => WakeUp[]) => void
}

export default function WakeUpCard({ data, stagedChanges, setStagedChanges }: WakeUpCardParam) {
    const display = stagedChanges.find((s) => s.id === data.id) ?? data

    const update = (patch: Partial<WakeUp>) =>
        setStagedChanges((prev) => {
            const current = prev.find((s) => s.id === data.id) ?? data
            return [
                ...prev.filter((s) => s.id !== data.id),
                { ...current, ...patch },
            ]
        })

    return (
        <div className="flex flex-col rounded border-1 w-fit p-2">
            <p>Hour:
                <input type="number" min={0} max={23} value={display.hour}
                    onChange={(e) => update({ hour: Number(e.target.value) })}/>
            </p>
            <p>Minute:
                <input type="number" min={0} max={59} value={display.minute}
                    onChange={(e) => update({ minute: Number(e.target.value) })}/>
            </p>
            <p>Second:
                <input type="number" min={0} max={59} value={display.second}
                    onChange={(e) => update({ second: Number(e.target.value) })}/>
            </p>
            <p>Event:
                <input type="text" value={display.type}
                    onChange={(e) => update({ type: e.target.value })}/>
            </p>
        </div>
    )
}
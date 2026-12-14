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
        <div className="flex w-72 flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="grid grid-cols-3 gap-2">
                <label className="flex flex-col gap-1">
                    <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
                        Hour
                    </span>
                    <input type="number" min={0} max={23} value={display.hour}
                        onChange={(e) => update({ hour: Number(e.target.value) })}
                        className="w-full rounded-md border border-gray-300 bg-gray-50 px-2 py-2 text-center text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200" />
                </label>
                <label className="flex flex-col gap-1">
                    <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
                        Minute
                    </span>
                    <input type="number" min={0} max={59} value={display.minute}
                        onChange={(e) => update({ minute: Number(e.target.value) })}
                        className="w-full rounded-md border border-gray-300 bg-gray-50 px-2 py-2 text-center text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200" />
                </label>
                <label className="flex flex-col gap-1">
                    <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
                        Second
                    </span>
                    <input type="number" min={0} max={59} value={display.second}
                        onChange={(e) => update({ second: Number(e.target.value) })}
                        className="w-full rounded-md border border-gray-300 bg-gray-50 px-2 py-2 text-center text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200" />
                </label>
            </div>

            <label className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
                    Event
                </span>
                <select value={display.type}
                    onChange={(e) => update({ type: e.target.value })}
                    className="rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200">
                    <option value="trade">Trade</option>
                    <option value="analysis">Analysis</option>
                </select>
            </label>
        </div>
    )
}
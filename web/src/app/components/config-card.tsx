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
        <div className="flex w-72 flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <p className="font-mono text-sm font-semibold text-orange-600">{data.key}</p>

            <p className="text-sm text-gray-500">{data.description}</p>

            <label className="flex flex-col gap-1">
                <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
                    Value
                </span>
                <input
                    type="text"
                    value={display.value}
                    onChange={(e) => update({ value: e.target.value })}
                    className="rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200"
                />
            </label>
        </div>
    )
}
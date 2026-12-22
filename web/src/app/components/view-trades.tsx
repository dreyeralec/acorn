"use client"

import { useState, useEffect } from "react"
import { Trade } from "@/src/lib/types"
import { ErrorState } from "@/src/lib/types"

interface ViewTradesParam {
    setError: (e: ErrorState) => void
}

export default function ViewTrades({ setError }: ViewTradesParam) {
    const [trades, setTrades] = useState<Trade[]>([])

    const fetchTrades = async () => {
        try {
            const response = await fetch("/api/trades")

            if (!response.ok) {
                setError({message: `API returned ${response.status}`, open: true})
            }

            const data = await response.json()

            setTrades(data.trades)
        } catch (error) {
            console.error("Failed to fetch trades: ", error)
            setError({message: "Failed to fetch trades", open: true})
        }
    }

    useEffect(() => {
        fetchTrades()
    }, [])

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
                <thead className="border-b-2 border-orange-500 bg-gray-50">
                    <tr>
                        {["ID", "Created", "Action", "Performed", "Price", "Quantity", "Ticker"].map((h) => (
                            <th key={h} className="px-4 py-3 text-xs font-medium uppercase tracking-wide text-gray-600">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {trades?.map((t) => (
                        <tr key={t.id} className="transition-colors hover:bg-orange-50">
                            <td className="px-4 py-3 font-mono text-gray-500">{t.id}</td>
                            <td className="px-4 py-3 text-gray-500">{t.created.toString()}</td>
                            <td className="px-4 py-3 text-gray-900">{t.action}</td>
                            <td className="px-4 py-3 text-gray-900">{t.performed ? "Executed" : "Discarded"}</td>
                            <td className="px-4 py-3 text-gray-900">{t.price}</td>
                            <td className="px-4 py-3 text-gray-900">{t.quantity}</td>
                            <td className="px-4 py-3 font-mono font-semibold text-orange-600">{t.ticker}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
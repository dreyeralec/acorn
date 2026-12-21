"use client"

import { ErrorState } from "@/src/lib/types"
import Button from "./button"
import { styleType } from "./button"

interface ErrorCardParam {
    message: string
    setError: (e: ErrorState) => void
}

export default function ErrorCard({ message, setError}: ErrorCardParam) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 p-4">
            <div className="flex w-full max-w-md flex-col rounded-xl border border-gray-200 bg-white shadow-xl">
                <div className="flex items-center gap-2 border-b border-gray-200 px-6 py-4">
                    <h2 className="text-lg font-semibold text-red-600">Error</h2>
                </div>

                <div className="bg-gray-50 px-6 py-6">
                    <p className="text-sm text-gray-700">
                        {message}
                    </p>
                </div>

                <div className="flex justify-end border-t border-gray-200 px-6 py-4">
                    <Button
                        label="Close"
                        style={styleType.close}
                        onClick={() => setError({message: "", open: false})}
                    />
                </div>
            </div>
        </div>
    )
}
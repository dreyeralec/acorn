import { NextResponse } from "next/server"
import sql from "../../../database/sql"
import { WakeUp } from "@/src/lib/types"

export async function GET() {
    try {
        const data = await sql`SELECT * FROM config_wake_ups;`

        return NextResponse.json({ wake_ups: data })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Database error", status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const data: WakeUp[] = await request.json()

        await WriteToDb(data)

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Error saving wake ups", status: 500 })
    }
}

async function WriteToDb(data: WakeUp[]) {
    await Promise.all(
        data.map((w) => sql`UPDATE config_wake_ups
                            SET hour = ${w.hour},
                                minute = ${w.minute},
                                second = ${w.second},
                                type = ${w.type}
                            WHERE id = ${w.id};`)
    );
}
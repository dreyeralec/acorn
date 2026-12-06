import { NextResponse } from "next/server"
import sql from "../../../database/sql"

export async function GET() {
    try {
        const [config, wake_ups] = await Promise.all([
            sql`SELECT * FROM config`,
            sql`SELECT * FROM config_wake_ups`
        ])

        return NextResponse.json({ config: config, wake_ups: wake_ups })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Database error", status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const config = await request.json()

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Error saving config", status: 500 })
    }
}

async function SaveConfigField(id: number, value: string) {
    await sql`UPDATE config SET value = ${value} WHERE id = ${id}`
}
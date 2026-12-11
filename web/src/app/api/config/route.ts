import { NextResponse } from "next/server"
import sql from "../../../database/sql"
import { Config } from "@/src/lib/types"

export async function GET() {
    try {
        const data = await sql`SELECT * FROM config;`

        return NextResponse.json({ config: data })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Database error" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const data: Config[] = await request.json()

        await WriteToDb(data)

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Error saving config"}, { status: 500 })
    }
}

async function WriteToDb(data: Config[]) {
    await Promise.all(
        data.map((c) => sql`UPDATE config
                            SET value = ${c.value}
                            WHERE id = ${c.id};`)
    );
}
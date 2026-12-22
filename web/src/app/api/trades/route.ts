import { NextResponse } from "next/server"
import sql from "../../../database/sql"

export async function GET() {
    try {
        const data = await sql`SELECT * FROM trades;`

        return NextResponse.json({ trades: data })
    } catch (error) {
        console.error(error)
        return NextResponse.json({ error: "Database error" }, { status: 500 })
    }
}
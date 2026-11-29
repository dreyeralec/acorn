import { NextResponse } from "next/server";
import fs from "fs";
import yaml from "js-yaml";
import path from "path";

const configPath = path.join(process.cwd(), "config.yaml");

export async function GET() {
    const file = fs.readFileSync(configPath, "utf8");
    const config = yaml.load(file);

    return NextResponse.json(config);
}

export async function POST(request: Request) {
    const config = await request.json();

    const file = yaml.dump(config);

    fs.writeFileSync(configPath, file, "utf8");

    return NextResponse.json({ success: true });
}
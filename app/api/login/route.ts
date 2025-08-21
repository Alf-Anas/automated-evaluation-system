import { NextResponse } from "next/server"
import { sessions, users } from "./auth"

function generateToken() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export async function POST(request: Request) {
    const { email, password }: { email: string; password: string } =
        await request.json()

    if (!email || !password) {
        return NextResponse.json(
            {
                success: false,
                message: "Email and Password are mandatory!",
            },
            { status: 422 }
        )
    }

    try {
        const user = users.find(
            (u) => u.email === email && u.password === password
        )

        if (!user) {
            return NextResponse.json(
                { success: false, message: "Invalid email or password!" },
                { status: 401 }
            )
        }

        const token = generateToken()
        sessions[token] = user.email

        return NextResponse.json(
            {
                success: true,
                data: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    token,
                },
                message: "OK",
            },
            { status: 200 }
        )
    } catch (error) {
        return NextResponse.json(
            { success: false, message: JSON.stringify(error) },
            { status: 500 }
        )
    }
}

import { NextResponse } from "next/server"
import { tasks } from "./data"
import { generateRandomId } from "@/utils/helper"
import { getUserFromHeader } from "../login/auth"
import { TaskType } from "@/types/task.interface"

export async function GET() {
    return NextResponse.json({ success: true, data: tasks, message: "OK" })
}

export async function POST(request: Request) {
    const { title, description } = await request.json()
    const user = getUserFromHeader(request)

    if (!user.success || !user.data) {
        return NextResponse.json(
            {
                success: false,
                message: user.message,
            },
            { status: 401 }
        )
    }
    if (!title || !description) {
        return NextResponse.json(
            {
                success: false,
                message: "title and description required",
            },
            { status: 422 }
        )
    }

    const newTask: TaskType = {
        id: generateRandomId(),
        title,
        description,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: user.data.name,
        updatedBy: user.data.name,
    }

    tasks.push(newTask)

    return NextResponse.json(
        { success: true, data: newTask, message: "OK" },
        { status: 201 }
    )
}

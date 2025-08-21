import { NextResponse } from "next/server"
import { tasks } from "../data"
import { getUserFromHeader } from "../../login/auth"

export async function GET(
    _: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const task = tasks.find((t) => t.id === id)
    if (!task) {
        return NextResponse.json(
            { success: false, message: "Task not found" },
            { status: 404 }
        )
    }
    return NextResponse.json({ success: true, data: task, message: "OK" })
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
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

    const { title, description } = await request.json()
    const { id } = await params
    const task = tasks.find((t) => t.id === id)

    if (!task) {
        return NextResponse.json(
            { success: false, message: "Task not found" },
            { status: 404 }
        )
    }

    task.title = title ?? task.title
    task.description = description ?? task.description
    task.updatedBy = user.data.name
    task.updatedAt = new Date().toISOString()

    return NextResponse.json({ success: true, data: task, message: "OK" })
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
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

    const { id } = await params
    const index = tasks.findIndex((t) => t.id === id)
    if (index === -1) {
        return NextResponse.json(
            { success: false, message: "Task not found" },
            { status: 404 }
        )
    }

    const deletedTask = tasks.splice(index, 1)[0]
    return NextResponse.json({
        success: true,
        data: deletedTask,
        message: "OK",
    })
}

import { NextResponse } from "next/server"
import { applicants } from "./data"
import { generateRandomId } from "@/utils/helper"
import { ApplicantType } from "@/types/applicant.interface"
import { tasks } from "../tasks/data"
import { getUserFromHeader } from "../login/auth"

export async function GET() {
    const allAppl = applicants.map((item) => {
        const task = tasks.find((it) => it.id === item.taskId)
        return { ...item, task: task }
    })

    return NextResponse.json({ success: true, data: allAppl, message: "OK" })
}

export async function POST(request: Request) {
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

    const { email, firstName, lastName, taskId } = await request.json()

    if (!email || !firstName || !lastName || !taskId) {
        return NextResponse.json(
            { success: false, message: "All fields are required" },
            { status: 422 }
        )
    }
    const theTask = tasks.find((it) => it.id === taskId)
    if (!theTask) {
        return NextResponse.json(
            { success: false, message: "Invalid task!" },
            { status: 422 }
        )
    }

    const newApplicant: ApplicantType = {
        id: generateRandomId(),
        email,
        firstName,
        lastName,
        taskId,
        status: "EmailSent",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        assignedBy: user.data.name,
    }

    applicants.push(newApplicant)

    return NextResponse.json(
        { success: true, data: newApplicant, message: "OK" },
        { status: 201 }
    )
}

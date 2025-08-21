import { NextResponse } from "next/server"
import { getUserFromHeader } from "../../login/auth"
import { applicants } from "../data"
import { tasks } from "../../tasks/data"

export async function GET(
    _: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params

    const applicant = applicants.find((t) => t.id === id)
    if (!applicant) {
        return NextResponse.json(
            { success: false, message: "Applicant not found" },
            { status: 404 }
        )
    }
    const task = tasks.find((it) => it.id === applicant.taskId)
    applicant.task = task
    if (applicant.status === "EmailSent") {
        applicant.status = "UnderReview"
    }
    return NextResponse.json({ success: true, data: applicant, message: "OK" })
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

    const { id } = await params
    const { email, firstName, lastName, taskId } = await request.json()
    const applicant = applicants.find((t) => t.id === id)

    if (!applicant) {
        return NextResponse.json(
            { success: false, message: "Applicant not found" },
            { status: 404 }
        )
    }

    applicant.email = email ?? applicant.email
    applicant.firstName = firstName ?? applicant.firstName
    applicant.lastName = lastName ?? applicant.lastName
    applicant.taskId = taskId ?? applicant.taskId
    applicant.updatedAt = new Date().toISOString()

    const theTask = tasks.find((it) => it.id === applicant.taskId)
    if (!theTask) {
        return NextResponse.json(
            { success: false, message: "Invalid task!" },
            { status: 422 }
        )
    }
    applicant.task = theTask

    return NextResponse.json({ success: true, data: applicant, message: "OK" })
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
    const index = applicants.findIndex((t) => t.id === id)
    if (index === -1) {
        return NextResponse.json(
            { success: false, message: "Applicant not found" },
            { status: 404 }
        )
    }

    const deletedApplicant = applicants.splice(index, 1)[0]
    return NextResponse.json({
        success: true,
        data: deletedApplicant,
        message: "OK",
    })
}

import { NextResponse } from "next/server"
import { applicants } from "../../data"
import { tasks } from "@/app/api/tasks/data"

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { notes, submissionUrl } = await request.json()

    if (!notes || !submissionUrl) {
        return NextResponse.json(
            { success: false, message: "All fields are required" },
            { status: 422 }
        )
    }
    const { id } = await params
    const applicant = applicants.find((t) => t.id === id)

    if (!applicant) {
        return NextResponse.json(
            { success: false, message: "Applicant not found" },
            { status: 404 }
        )
    }
    if (!applicant.session) {
        return NextResponse.json(
            { success: false, message: "Session not started!" },
            { status: 422 }
        )
    }

    applicant.status = "Submitted"
    applicant.session.step = "CONFIRMATION"
    applicant.session.submissionUrl = submissionUrl
    applicant.session.notes = notes
    applicant.session.submittedAt = new Date().toISOString()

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

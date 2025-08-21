import { TaskType } from "./task.interface"

export interface ApplicantType {
    id: string
    email: string
    firstName: string
    lastName: string
    taskId: string
    status: "EmailSent" | "UnderReview" | "Submitted"
    createdAt: string
    updatedAt: string
    assignedBy: string
    task?: TaskType
    session?: ApplicantSessionType
}

export type EvaluationStep =
    | "WELCOME"
    | "INSTRUCTIONS"
    | "SUBMISSION"
    | "CONFIRMATION"

export interface ApplicantSessionType {
    startedAt: string
    expiresAt: string
    step: EvaluationStep
    notes?: string
    submissionUrl?: string
    submittedAt?: string | null
}

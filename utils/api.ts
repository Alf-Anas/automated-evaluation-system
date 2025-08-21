import axios from "axios"
import { getCookie } from "cookies-next"
import { COOKIES } from "./constant"

const HOST = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
})

HOST.interceptors.request.use(
    (config) => {
        const tokenCookie = getCookie(COOKIES.TOKEN)
        if (tokenCookie) {
            config.headers["Authorization"] = "Bearer " + tokenCookie
        }
        return config
    },
    (error) => {
        Promise.reject(error)
    }
)

export const API = {
    postLogin: (params: { email: string; password: string }) =>
        HOST.post(`/api/login`, params),

    getListTask: () => HOST.get(`/api/tasks`),
    getTaskById: (id: string) => HOST.get(`/api/tasks/${id}`),
    postTask: ({
        title,
        description,
    }: {
        title: string
        description: string
    }) => HOST.post(`/api/tasks`, { title, description }),
    putTask: ({
        title,
        description,
        id,
    }: {
        title: string
        description: string
        id: string
    }) => HOST.put(`/api/tasks/${id}`, { title, description }),
    deleteTaskById: (id: string) => HOST.delete(`/api/tasks/${id}`),

    getListApplicant: () => HOST.get(`/api/applicants`),
    getApplicantById: (id: string) => HOST.get(`/api/applicants/${id}`),
    postApplicant: ({
        email,
        firstName,
        lastName,
        taskId,
    }: {
        email: string
        firstName: string
        lastName: string
        taskId: string
    }) => HOST.post(`/api/applicants`, { email, firstName, lastName, taskId }),
    putApplicant: ({
        email,
        firstName,
        lastName,
        taskId,
        id,
    }: {
        email: string
        firstName: string
        lastName: string
        taskId: string
        id: string
    }) =>
        HOST.put(`/api/applicants/${id}`, {
            email,
            firstName,
            lastName,
            taskId,
        }),
    deleteApplicantById: (id: string) => HOST.delete(`/api/applicants/${id}`),

    putApplicantStart: (id: string) => HOST.put(`/api/applicants/${id}/start`),
    putApplicantNext: (id: string) => HOST.put(`/api/applicants/${id}/next`),
    putApplicantPrev: (id: string) => HOST.put(`/api/applicants/${id}/prev`),
    putApplicantSubmit: ({
        notes,
        submissionUrl,
        id,
    }: {
        notes: string
        submissionUrl: string
        id: string
    }) => HOST.put(`/api/applicants/${id}/submit`, { notes, submissionUrl }),
    putApplicantExpire: (id: string) =>
        HOST.put(`/api/applicants/${id}/expire`),
}

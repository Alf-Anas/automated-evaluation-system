export const ROUTE = {
    HOME: {
        URL: "/",
    },
    ADMIN: {
        URL: "/admin",
        MANAGE_TASK: {
            LABEL: "Task",
            TITLE: "Task Management",
            URL: "/admin/task",
        },
        MANAGE_APPLICANT: {
            LABEL: "Applicant",
            TITLE: "Applicant Management",
            URL: "/admin/applicant",
            REVIEW: {
                TITLE: "Applicant Review",
                setURL: (id: string) => `/admin/applicant/${id}`,
            },
        },
    },
    TASK: {
        URL: "/task",
        DETAIL: {
            setURL: (id: string) => `/task/${id}`,
        },
    },

    LOGIN: {
        URL: "/login",
    },
}

export const LOCAL_STORAGE = {
    PROFILE: "profile",
}

export const COOKIES = {
    TOKEN: "token",
}

export const DEFAULT_COOKIE_BEHAVIOUR = { maxAge: 60 * 60 * 24 * 7 } // Seven days

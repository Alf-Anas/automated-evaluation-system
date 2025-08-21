export const users = [
    {
        id: "user_001",
        email: "admin@mail.com",
        password: "abcd1234",
        name: "Admin 001",
    },
]

export const sessions: Record<string, string> = {}

export function getUserFromHeader(request: Request) {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return {
            success: false,
            message: "Unauthorized: No token provided",
        }
    }

    const token = authHeader.split(" ")[1]
    const email = sessions[token]

    if (!email) {
        return {
            success: false,
            message: "Unauthorized: Invalid token",
        }
    }
    const user = users.find((it) => it.email === email)
    if (!user) {
        return {
            success: false,
            message: "User not found!",
        }
    }
    return {
        success: true,
        data: users[0],
        message: "OK",
    }
}

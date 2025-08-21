export function getBaseUrl() {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : ""
    return baseUrl || ""
}

export function generateRandomId(): string {
    return (
        Date.now().toString(36) + Math.random().toString(36).substring(2, 8)
    ).toUpperCase()
}

export type Lock = {
    id: number
    name: string
    status: "Online" | "Offline"
    battery: number
    isLocked: boolean
}
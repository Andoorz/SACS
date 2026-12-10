type LockCardProps = {
    name: string
    status: "Online" | "Offline"
    battery: number
    isLocked: boolean
    onToggle: () => void
}

export function LockCard({name, status, battery, isLocked, onToggle}: LockCardProps) {

    return(
        <article>
            <h3>{name}</h3>
            <p>Status: {status}</p>
            <p>Battery: {battery}%</p>
            <p>Door: {isLocked ? "Locked" : "Unlocked"}</p>

            <button onClick={onToggle}>
                {isLocked ? "Unlock door" : "Lock door"}
            </button>
        </article>
    )
}
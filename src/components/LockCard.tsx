import { useState } from "react"

type LockCardProps = {
    name: string,
    status: "Online" | "Offline",
    battery: number
}

export function LockCard({name, status, battery}: LockCardProps) {
    const [isLocked, setIsLocked] = useState(true);

    function handleToggleLock() {
        setIsLocked((currentState) => !currentState)
    }

    return(
        <article>
            <h3>{name}</h3>
            <p>Status: {status}</p>
            <p>Battery: {battery}%</p>
            <p>Door: {isLocked ? "Locked" : "Unlocked"}</p>

            <button onClick={handleToggleLock}>
                {isLocked ? "Unlock door" : "Lock door"}
            </button>
        </article>
    )
}
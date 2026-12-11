import type { Lock } from "../types/lock"

type DashboardProps = {
    locks: Lock[];
}

export function Dashboard({ locks }: DashboardProps) {

    const totalLocks = locks.length
    const onlineLocks = locks.filter(lock => lock.status === "Online").length;
    const unlockedLocks = locks.filter(lock => !lock.isLocked).length;

    return (
        <>
            <h1>Dashboard</h1>
            <p>Total locks: {totalLocks}</p>
            <p>Online locks: {onlineLocks}</p>
            <p>Doors unlocked: {unlockedLocks}</p>
        </>
    )
}
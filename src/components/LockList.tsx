import { LockCard } from "./LockCard";
import type { Lock } from "../types/lock";

export type LockListProps = {
    locks: Lock[]
    onToggleLock: (lockId: number) => void
}

export function LockList({locks, onToggleLock}: LockListProps) {

    return (
        <section>
            {locks.map((lock) => (
                <LockCard 
                    key={lock.id}
                    name={lock.name}
                    status={lock.status}
                    battery={lock.battery}
                    isLocked={lock.isLocked}
                    onToggle={() => onToggleLock(lock.id)}
                />
            ))}
        </section>       
    )

}
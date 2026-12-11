import { useState } from 'react';
import { LockList } from '../components/LockList';
import type { Lock } from '../types/lock';

type LocksProps = {
  locks: Lock[]
  onToggleLock: (lockId: number) => void
  onAddLock: (newLock: Lock) => void
}

export function Locks({locks, onToggleLock, onAddLock}: LocksProps) {

  const [newLockName, setNewLockName] = useState("");
  const [newLockBattery, setNewLockBattery] = useState(100);
  const [error, setError] = useState("");
  
  function handleLock(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!newLockName.trim()) {
      setError("Lock name cannot be empty.");
      return;
    }

    if (newLockBattery < 0 || newLockBattery > 100) {
      setError("Battery level must be within 0 and 100.");
      return;
    }

    setError("");

    const newLock: Lock = {
      id: Date.now(),
      name: newLockName.trim(),
      status: "Online",
      battery: newLockBattery,
      isLocked: true,
    }

    onAddLock(newLock)
    setNewLockName("");
    setNewLockBattery(100);
  
  }
 

    return (
        <>
            <h1>Locks</h1>
            <form onSubmit={handleLock}>
                <h3>Add new Lock</h3>
                {error && <p role="alert">{error}</p>}
                <div>
                    <label htmlFor="lockName">Lock name</label>
                    <input
                    id="lockName"
                    type="text"
                    value={newLockName}
                    onChange={(event) => setNewLockName(event.target.value)}
                    required
                    />
                </div>

                <div>
                    <label htmlFor="lockBattery">Battery level (%)</label>
                    <input 
                    id="lockBattery"
                    type="number"
                    min="0"
                    max="100"
                    value={newLockBattery}
                    onChange={(event) => setNewLockBattery(Number(event.target.value))}
                    required
                    />
                </div>

                <button type="submit">Add Lock</button>
            </form>

            <LockList 
            locks={locks}
            onToggleLock={onToggleLock}
            /> 
        </>
    )
}
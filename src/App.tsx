import './App.css'
import { Header } from './components/Header';
import { useState, useEffect } from 'react';
import { LockList } from './components/LockList';


type Lock = {
  id: number;
  name: string;
  status: "Online" | "Offline";
  battery: number;
  isLocked: boolean;
}



function App() {

  const [locks, setLocks] = useState<Lock[]>([
  {
    id: 1,
    name: "Main Entrance",
    status: "Online",
    battery: 87,
    isLocked: true,
  },
  {
    id: 2,
    name: "Server Room",
    status: "Offline",
    battery: 4,
    isLocked: false,
  },
  {
    id: 3,
    name: "Office Door",
    status: "Offline",
    battery: 98,
    isLocked: true,
  },
  {
    id: 4,
    name: "Conference Room",
    status: "Online",
    battery: 54,
    isLocked: true,
  }
])

const [newLockName, setNewLockName] = useState("");
const [newLockBattery, setNewLockBattery] = useState(100);
const [error, setError] = useState("");
const totalLocks = locks.length
const onlineLocks = locks.filter(lock => lock.status === "Online").length;
const unlockedLocks = locks.filter(lock => lock.isLocked === false).length;

useEffect(() => {
  console.log(`Total locks: ${locks.length}`);
  
}, [locks]);

function handleLock(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if(!newLockName.trim()) {
    setError("Lock name cannot be empty.")
    return;
  }

  if(newLockBattery < 0 || newLockBattery > 100) {
    setError("Battery level must be within 0 and 100.")
    return
  }

  setError("");

  const newLock: Lock = {
    id: Date.now(),
    name: newLockName,
    status: "Online",
    battery: newLockBattery,
    isLocked: true,
  }

  setLocks((currentLocks) => [...currentLocks, newLock])

  setNewLockName("");
  setNewLockBattery(100);
}
 
function handleToggleLock(lockId:number) {
  setLocks(currentLocks =>
    currentLocks.map(lock =>
      lock.id === lockId ? {...lock, isLocked: !lock.isLocked} : lock
    )
  )
}

  return (
    <div>
      <Header />
      <main>
        <h2>Dashboard</h2>
        <p>Welcome to your access control system</p>
        <p>Current number of locks: {totalLocks}</p>
        <p>Online locks: {onlineLocks}</p>
        <p>Doors Unlocked: {unlockedLocks}</p>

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
          onToggleLock={handleToggleLock}
        />


      </main>
    </div>
  )
};

export default App;
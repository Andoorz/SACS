import './App.css'
import { Header } from './components/Header';
import { Routes, Route, Link } from "react-router-dom";
import { Dashboard } from './pages/Dashboard';
import { Locks } from './pages/Locks';
import { Users } from './pages/Users';
import type { Lock } from './types/lock';
import { useState } from 'react';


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



  function handleToggleLock(lockId: number) {
    setLocks(currentLocks =>
      currentLocks.map(lock =>
        lock.id === lockId
          ? { ...lock, isLocked: !lock.isLocked }
          : lock
      )
    );
  }

  function handleAddLock(newLock: Lock) {
    setLocks(currentLocks => [...currentLocks, newLock]);
  }

  return (
    <div>
      <Header />
      <main>
        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/locks">Locks</Link>
          <Link to="/users">Users</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard locks={locks} />} />
          <Route path="/locks" element={<Locks locks={locks} onToggleLock={handleToggleLock} onAddLock={handleAddLock}/>} />
          <Route path="/users" element={<Users />} />
        </Routes>
        {/* <h2>Dashboard</h2>
        <p>Welcome to your access control system</p>
         */}

        


      </main>
    </div>
  )
};

export default App;
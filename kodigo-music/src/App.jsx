import { Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from './components/NavBar'
import PlayerBar from './components/PlayerBar'
import Home from './views/Home'
import Search from './views/Search'
import Account from './views/account/Account'
import { useState } from 'react'


export default function App() {
  const [query, setQuery] = useState('')
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search query={query} setQuery={setQuery}/>} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </main>
      <PlayerBar />
    </>
  )
}


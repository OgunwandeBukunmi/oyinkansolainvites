

import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Invite from './pages/Invite'
import Heart from './pages/Heart'
import Others from './pages/Others'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/invite/:id" element={<Invite />} />
        <Route path="/heart" element={<Heart />} />
        <Route path="*" element={<Others />} />
      </Routes>
    </>
  )
}

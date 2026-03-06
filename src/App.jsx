import { Suspense, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'

import Tickets from './components/Tickets/Tickets'
import Footer from './components/Footer/Footer'

const fetchTickets = async () => {
  const res = await fetch("/tickets.json")
  return res.json()
}

const ticketPromise = fetchTickets()
function App() {



  const [inProgressCount, setINProgressCount] = useState(0)
  const [selectedCard, setIsSelectedCard] = useState([])
  console.log(selectedCard)
  return (
    < >
      <Navbar></Navbar>
      <Banner inProgressCount={inProgressCount}></Banner>
      <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
        <Tickets selectedCard={selectedCard} setIsSelectedCard={setIsSelectedCard} inProgressCount={inProgressCount} setINProgressCount={setINProgressCount} ticketPromise={ticketPromise}></Tickets>
      </Suspense>
      <Footer></Footer>
    </>
  )
}

export default App

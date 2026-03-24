import { Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Home from './Home'
function App() {
  return (
    <>
      <Navbar />
      {/* <Home></Home> */}
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  )
}

export default App
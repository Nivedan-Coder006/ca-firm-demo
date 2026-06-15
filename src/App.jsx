import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './navbar'
import Home from './pages/home'
import About from './pages/about'
import Services from './pages/services'
import Contact from './pages/contact'

import GST from './pages/services/gst'
import Tax from './pages/services/tax'
import Audit from './pages/services/audit'
import Company from './pages/services/company'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
      
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services/gst-filing" element={<GST />} />
<Route path="/services/income-tax" element={<Tax />} />
<Route path="/services/audit" element={<Audit />} />
<Route path="/services/company-registration" element={<Company />} />
      </Routes>
       <Footer />
    </BrowserRouter>
  )
}

export default App
import Footer from './footer'


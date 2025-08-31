import React, { useContext } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'
import Home from './pages/Home';
import Energy from './pages/Energy';
import Factors from './pages/Factors';
import Client from './pages/Client';
import SMarket from './pages/SMarket';
import PersonalH from './pages/PersonalH';
import Login from './pages/Login';
import Notes from './pages/Notes';
import Navbar from './components/Navbar';
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom'
import {MainContext} from './context/MainContext'
import PersonalL from './pages/PersonalL';
import Orders from './pages/Orders';
import Footer from './components/Footer';
import Page from './pages/Page';
import AddAdmin from './pages/AddAdmin';



const App = () => {
  const {dark} = useContext(MainContext)
  return (
    <div className={`h-[100vh] w-[100vw] ${dark ? "bg-gradient-to-b from-[#0f172a] to-[#1e3a5f]" : "bg-gradient-to-b from-[#f0f8ff] to-[#497896ff]"} flex flex-col gap-3 py-5 overflow-x-hidden`}>
        <Router>
          <div className='h-[8vh]  w-full'>
            <Navbar />
          </div>
        
        <div className='overflow-y-scroll h-[84vh]'>
        
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/energy" element={ <Energy />} />
            <Route path="/add-admin" element={ <AddAdmin />} />
            <Route path="/factors" element={<Factors />} />
            <Route path="/client" element={<Client />} />
            <Route path="/smarket" element={<SMarket />} />
            <Route path="/personalh" element={<PersonalH />} />
            <Route path="/personall" element={<PersonalL />} />
            <Route path="/login" element={<Login />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/orders" element={<Orders />} />
            <Route path='/energy/:singleId' element = {<Page />}/>
            <Route path='/smarket/:singleId' element = {<Page />}/>          
            <Route path='/personalh/:singleId' element = {<Page />}/>          
            <Route path='/personall/:singleId' element = {<Page />}/>
          </Routes>
        </div>
        <div className='h-[8vh]'>
          <Footer />   
        </div>
      </Router>
    </div>
  )
}

export default App

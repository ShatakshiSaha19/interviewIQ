import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import InterviewPage from './pages/InterviewPage'
import { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice.js'
import InterviewHistory from './pages/InterviewHistory.jsx'
import Pricing from './pages/Pricing.jsx'
import InterviewReport from './pages/InterviewReport.jsx'

export const ServerURL = "https://interviewiq-7gi3.onrender.com"
function App() {

  const disPatch=useDispatch()
  useEffect(() => {
    const getUser = async () => {
      try{
          const result=await axios.get(ServerURL + "/api/user/current-user",{withCredentials:true})
         disPatch(setUserData(result.data))
      } catch(error){
          console.log(error)
          disPatch(setUserData(null))
      }
    }
    getUser()
  }, [disPatch])
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/auth' element={<Auth />} />
      <Route path='/interview' element={<InterviewPage />} />
      <Route path='/history' element={<InterviewHistory />} />
      <Route path='/pricing' element={<Pricing />} />
      <Route path='/report/:id' element={<InterviewReport />} />
      


    </Routes>
  )
}

export default App


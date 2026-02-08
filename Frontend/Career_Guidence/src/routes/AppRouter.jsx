import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '../pages/home/Home'
import AdminLogin from '../pages/home/AdminLogin'
import NewUser from '../pages/home/NewUser'
import AdminHome from '../pages/admin/AdminHome'
import UserLogin from '../pages/home/UserLogin'
import UserHome from '../pages/user/UserHome'
import Addjob from '../pages/company/Addjob'
import Viewjob from '../pages/company/Viewjob'
import ResumeUpload from '../pages/user/ResumeUpload'
import ResultJobs from '../pages/user/ResultJobs'
import Predict from '../pages/user/Predict'
import ChatGPT from '../pages/user/ChatGPT'
import NewCompany from '../pages/home/NewCompany'
import CompanyLogin from '../pages/home/CompanyLogin'
import CompanyHome from '../pages/company/CompanyHome'
import ViewCompany from '../pages/admin/ViewCompany'




function AppRouter() {
  return (
    <BrowserRouter>
        <Routes >
            <Route path='/' element={< Home/>}/>
            <Route path='/AdminLogin' element={< AdminLogin/>}/>
             <Route path='/NewUser' element={< NewUser/>}/>
               <Route path='/AdminHome' element={< AdminHome/>}/>
                 <Route path='/UserLogin' element={< UserLogin/>}/>
                   <Route path='/UserHome' element={< UserHome/>}/>
                    <Route path='/Addjob' element={< Addjob/>}/>
                      <Route path='/Viewjob' element={< Viewjob/>}/>
                       <Route path='/ResumeUpload' element={< ResumeUpload/>}/>
                        <Route path='/ResultJob' element={< ResultJobs/>}/>
                         <Route path='/Predict' element={< Predict/>}/>
                          <Route path='/Chatbot' element={< ChatGPT/>}/>
                          <Route path='/NewCompany' element={< NewCompany/>}/>
                            <Route path='/CompanyLogin' element={< CompanyLogin/>}/>
                              <Route path='/CompanyHome' element={< CompanyHome/>}/>
                               <Route path='/ViewCompany' element={< ViewCompany/>}/>
                        
        </Routes>
         </BrowserRouter>
  )
}

export default AppRouter
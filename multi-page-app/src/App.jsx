import React from 'react'
import { Routes,Route } from 'react-router-dom'
import { Link } from 'react-router-dom'
import HomePage from './components/HomePage'
import AboutPage from './components/AboutPage'
import UserListPage from './components/UserListPage'
import IndividualUserPage from './components/IndividualUserPage'
import NavBar from './components/NavBar'

function App() {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path ='/' element ={<HomePage />} />
        <Route path ='/about' element = {<AboutPage />} />
        <Route path = '/users' element ={<UserListPage />}/>
        <Route path = '/users/:id' element = {<IndividualUserPage/>} />
      </Routes>
    </div>
  )
}

export default App
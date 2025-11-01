import React from 'react'
import { Link } from 'react-router-dom'

function NavBar() {
  return (
    <div className='bg-slate-800 text-white flex items-center justify-between p-4'>
        <div>
            <h1>My App</h1>
        </div>
        <div>
            <ul>
                <li> <Link to = "/">Home </Link></li>
                <li> <Link to ="/about">About</Link></li>
                <li> <Link to ="/users" >UsersList</Link></li>

            </ul>
        </div>
    </div>
  )
}

export default NavBar
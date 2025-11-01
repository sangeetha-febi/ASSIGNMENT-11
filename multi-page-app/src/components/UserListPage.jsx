import React from 'react'
import { Link } from 'react-router-dom';


function UserListPage() {
    
const users = [
  { id: 1, name: 'sangeetha', email: 'sangeetha@gmail.com' },
  { id: 2, name: 'Prabakaran', email: 'sgpk@gmail.com' },
  { id: 3, name: 'Febin', email: 'Febin@gmail.com.com' },
  { id: 4, name: 'Jamieson', email: 'jamieson@gmail.com' },
];


  return (
    <div>
        <h1 className='flexjustify-center item-center text-4xl mt-8'> List of Users</h1>
        <div className ='flex justify-center item-center text -2xl mt-2'>
            {
                users.map(data=>(
                    <div key={data.id} >
                        <h1>{data.name}</h1>
                        <h1>{data.email}</h1>
                        <button className='border rounded px-2 py-3 p-2 mt-5 cursor-pointer'> < Link to = "/user/:id ">view</Link> </button>
                        </div>
                )

                )
            }
        </div>
    </div>


  )
}

export default UserListPage
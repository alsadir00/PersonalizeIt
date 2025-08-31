import React, { useState } from 'react'
import UserDisplay from '../components/UserDisplay'
import { clients } from '../assets/assets'


const PersonalH = () => {

  const selectedPersonalH = clients.filter((client) => (client.type === "personalh")) 


  const [personalHUser, setPersonalHUser] = useState(selectedPersonalH)


  return (
    <div className='flex flex-col gap-3'>
      {
        personalHUser.map((user,index) => (
          <div key={index} className='px-8 '>
            <UserDisplay name={user.name} idx={index + 1} type={user.type} id={user._id}  net={user.balance} city={user.city}/>
          </div>
        ))
      }
    </div>
  )
}

export default PersonalH

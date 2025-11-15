import React from 'react'
import { Link } from 'react-router-dom'
export default function NotFound(){
  return (
    <div className='app-container' style={{padding:'80px 0', textAlign:'center'}}>
      <h2>Page not found</h2>
      <p><Link to='/'>Return home</Link></p>
    </div>
  )
}

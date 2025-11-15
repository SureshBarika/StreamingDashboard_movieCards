import React from 'react'
import './Header.css'
import { SITE_TITLE } from '../../utils/constants'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className='header'>
      <div className='brand'>
        <div className='logo'>S</div>
        <div>
          <div style={{fontWeight:800}}>{SITE_TITLE}</div>
          <div style={{fontSize:12, color:'var(--muted)'}}>Binge better — curated picks</div>
        </div>
      </div>
      <nav style={{display:'flex', gap:12, alignItems:'center'}}>
        <Link to='/' style={{textDecoration:'none', color:'var(--muted)'}}>Home</Link>
        <a href='#' style={{textDecoration:'none', color:'var(--muted)'}}>Browse</a>
        <a href='#' style={{textDecoration:'none', color:'var(--muted)'}}>My List</a>
      </nav>
    </header>
  )
}

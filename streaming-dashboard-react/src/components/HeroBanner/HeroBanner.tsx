import React from 'react'
import './HeroBanner.css'
import { Movie } from '../../types/movie'
import { getImageUrl } from '../../api/tmdb'
import { Link } from 'react-router-dom'

type Props = { movie?: Movie }

export default function HeroBanner({ movie }: Props){
  if(!movie) return null
  return (
    <section className='hero' aria-label="Featured">
      <img src={getImageUrl(movie.backdrop_path || movie.poster_path, 'w780')} alt={movie.title} />
      <div className='overlay' />
      <div className='hero-content'>
        <h2 className='hero-title'>{movie.title}</h2>
        <p className='hero-overview'>{movie.overview?.slice(0,220)}{movie.overview && movie.overview.length>220 ? '...' : ''}</p>
        <div style={{display:'flex', gap:12}}>
          <Link to={`/movie/${movie.id}`} style={{textDecoration:'none'}}>
            <button style={{background:'var(--accent)', border:'none', padding:'10px 16px', borderRadius:8, color:'#fff', fontWeight:700}}>Watch</button>
          </Link>
          <button style={{background:'transparent', border:'1px solid rgba(255,255,255,0.06)', padding:'10px 16px', borderRadius:8, color:'var(--muted)'}}>More Info</button>
        </div>
      </div>
    </section>
  )
}

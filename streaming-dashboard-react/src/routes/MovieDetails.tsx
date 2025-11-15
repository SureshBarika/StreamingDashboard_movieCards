import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header/Header'
import { getMovieById, getImageUrl } from '../api/tmdb'
import { Movie } from '../types/movie'

export default function MovieDetails(){
  const { id } = useParams()
  const [movie, setMovie] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(()=>{
    if(!id) return
    setLoading(true)
    getMovieById(id)
      .then(data => setMovie(data))
      .catch(err => {
        console.error(err)
        setError('Failed to fetch movie details.')
      })
      .finally(() => setLoading(false))
  },[id])

  return (
    <div>
      <div className='app-container'>
        <Header />
        <div style={{marginTop:16}}>
          <Link to='/' style={{textDecoration:'none', color:'#9aa3b2'}}>← Back to home</Link>
        </div>

        {loading ? <div style={{padding:'40px 0'}}>Loading...</div> : error ? <div style={{padding:'40px 0', color:'#ff9b9b'}}>{error}</div> : movie ? (
          <div style={{display:'grid', gridTemplateColumns:'1fr 420px', gap:24, marginTop:18}}>
            <div style={{background:'var(--panel)', padding:18, borderRadius:12, minHeight:200}}>
              <h1 style={{marginTop:0}}>{movie.title}</h1>
              <p style={{color:'var(--muted)'}}>{movie.overview}</p>
              <div style={{marginTop:16, color:'var(--muted)'}}>
                <div><strong>Release:</strong> {movie.release_date || '—'}</div>
                <div><strong>Rating:</strong> {movie.vote_average || '—'}</div>
              </div>
            </div>
            <div style={{borderRadius:12, overflow:'hidden', background:'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))'}}>
              <img src={getImageUrl(movie.backdrop_path || movie.poster_path, 'w780')} alt={movie.title} style={{width:'100%', height:'100%', objectFit:'cover', display:'block'}} />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

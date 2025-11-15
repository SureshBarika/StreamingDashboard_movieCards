import React, { useEffect, useState } from 'react'
import Header from '../components/Header/Header'
import HeroBanner from '../components/HeroBanner/HeroBanner'
import MovieRow from '../components/MovieRow/MovieRow'
import { getPopular, getNowPlaying, getTopRated } from '../api/tmdb'
import { Movie } from '../types/movie'
import '../index.css'

export default function Home() {
  const [popular, setPopular] = useState<Movie[]>([])
  const [nowPlaying, setNowPlaying] = useState<Movie[]>([])
  const [topRated, setTopRated] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    Promise.all([getPopular(), getNowPlaying(), getTopRated()])
      .then(([p, n, t]) => {
        if(!mounted) return
        setPopular(p.results || [])
        setNowPlaying(n.results || [])
        setTopRated(t.results || [])
      })
      .catch(err => {
        console.error(err)
        setError('Failed to load movies. Make sure your TMDB API key is set in .env')
      })
      .finally(() => mounted && setLoading(false))
    return () => { mounted = false }
  }, [])

  return (
    <div>
      <div className='app-container'>
        <Header />
        {loading ? (
          <div style={{padding:'80px 0', textAlign:'center'}}>Loading...</div>
        ) : error ? (
          <div style={{padding:'80px 0', textAlign:'center', color:'#ff9b9b'}}>{error}</div>
        ) : (
          <>
            <HeroBanner movie={popular[0]} />
            <MovieRow movies={popular} categoryTitle="Popular on Streamly" />
            <MovieRow movies={nowPlaying} categoryTitle="Now Playing" />
            <MovieRow movies={topRated} categoryTitle="Top Rated" />
          </>
        )}
      </div>
    </div>
  )
}

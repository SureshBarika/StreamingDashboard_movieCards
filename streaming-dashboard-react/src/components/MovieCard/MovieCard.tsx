import React from 'react'
import './MovieCard.css'
import { Movie } from '../../types/movie'
import { getImageUrl } from '../../api/tmdb'
import { Link } from 'react-router-dom'

type Props = { movie: Movie }

export default function MovieCard({ movie }: Props){
  return (
    <Link to={`/movie/${movie.id}`} style={{textDecoration:'none', color:'inherit'}}>
      <article className='movie-card' title={movie.title}>
        <img src={getImageUrl(movie.poster_path)} alt={movie.title} />
        <div className='movie-meta'>
          <h4 className='movie-title'>{movie.title}</h4>
          <div className='movie-year'>{movie.release_date ? movie.release_date.slice(0,4) : ''}</div>
        </div>
      </article>
    </Link>
  )
}

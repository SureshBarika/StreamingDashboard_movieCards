import React from 'react'
import './MovieRow.css'
import MovieCard from '../MovieCard/MovieCard'
import { Movie } from '../../types/movie'

type Props = { movies: Movie[]; categoryTitle?: string }

export default function MovieRow({ movies, categoryTitle }: Props){
  return (
    <section className='row'>
      <div className='row-header'>
        <h3 className='row-title'>{categoryTitle}</h3>
      </div>
      <div className='row-cards'>
        {movies.map(m => <MovieCard key={m.id} movie={m} />)}
      </div>
    </section>
  )
}

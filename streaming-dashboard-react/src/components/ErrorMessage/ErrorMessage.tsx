import React from 'react'
import './ErrorMessage.css'
type Props = { message?: string }
export default function ErrorMessage({ message }: Props){
  return <div className='err'>{message || 'Something went wrong'}</div>
}

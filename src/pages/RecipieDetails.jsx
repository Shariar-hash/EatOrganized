import React from 'react'
import { useParams } from 'react-router'

export default function RecipieDetails(){
  const { id } = useParams()
  return (
    <section style={{padding:20}}>
      <h1>Recipie Details</h1>
      <p>Showing details for recipie id: {id}</p>
    </section>
  )
}

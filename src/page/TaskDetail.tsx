import React from 'react'
import { tasks } from './TaskList'
import { NavLink, useParams } from 'react-router-dom'

export default function TaskDetail() {
    const { id } = useParams()
    const check = tasks.find((p) => p.id.toString() === id)
  return (
    <div>
        <h2>{check?.title}</h2>
        <p>{check?.description}</p>
        <NavLink to={"/task"}><button>Quay lai</button></NavLink>
    </div>
  )
}

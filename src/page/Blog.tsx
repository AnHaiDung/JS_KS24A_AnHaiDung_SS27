import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export default function Blog() {
  return (
    <div>
        <div>
            <div style={{ display: "flex ", gap : 20 }}>
                <h2>My Blog</h2>
                <NavLink to={`/blog`}></NavLink>
            </div>
            <div>
                <h2>Danh sach bai viet</h2>
                <Outlet></Outlet>
            </div>
        </div>
    </div>
  )
}

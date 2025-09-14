import React from 'react'
import { NavLink } from 'react-router-dom';

export interface IDataTask {
  id: number;
  title: string;
  description: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export const tasks: IDataTask[] = [
  {
    id: 1,
    title: "Học React Router",
    description: "Làm quen với Dynamic Routes và useNavigate",
  },
  {
    id: 2,
    title: "Ôn lại Tailwind",
    description: "Thực hành tạo UI với các bảng Tailwind CSS",
  },
  {
    id: 3,
    title: "Hoàn thành BTVN",
    description: "Đẩy code lên GitHub với một link",
  },
];

export default function TaskList() {
  return (
    <>
    <h2>Danh sach san pham</h2>
    <div>
        {tasks.map((p)=>(
            <div key={p.id}>
                <ul>
                    <li>{p.title}</li>
                    <li>{p.description}</li>
                </ul>
                <NavLink to={`/task/${p.id}`}><button>Xem chi tiet</button></NavLink>
            </div>
        ))}
    </div>
    </>
  )
}

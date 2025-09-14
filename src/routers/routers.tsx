import { createBrowserRouter } from 'react-router-dom'
import Home from '../page/Home';
import About from '../page/About';
import Contact from '../page/Contact';
import ProductList from '../page/ProductList';
import ProductDetail from '../page/ProductDetail';
import TaskList from '../page/TaskList';
import TaskDetail from '../page/TaskDetail';
import Blog from '../page/Blog';
import Post from '../page/Post';
import PostDetail from '../page/PostDetail';
import NotFound from '../page/NotFound';
import Login from '../page/Login';
import Register from '../page/Register';
export const routers = createBrowserRouter([
    {path:"/", element:<Home></Home>},
    {path:"/contact", element:<Contact></Contact>},
    {path:"/about", element:<About></About>},
    {path:"/products", element:<ProductList></ProductList>},
    {path:"/products/:id", element:<ProductDetail></ProductDetail>},
    {path:"/task", element:<TaskList></TaskList>},
    {path:"/task/:id", element:<TaskDetail></TaskDetail>},
    {path:"/blog", element:<Blog></Blog>, children:[
        {
            index:true,
            element:<Post></Post>
        },
        {
            path:"post",
            element:<Post></Post>
        },
        {
            path:"post/:id",
            element:<PostDetail></PostDetail>
        }
    ]},
    {path:"*", element:<NotFound></NotFound>},
    {path:"/login", element:<Login></Login>},
    {path:"/register", element:<Register></Register>},
]);

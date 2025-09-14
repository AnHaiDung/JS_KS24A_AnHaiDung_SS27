import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{ display:"flex",backgroundColor:"blue",width: "100%", justifyContent:"space-around", padding: "30px 30px"}}>
        <Link to="/" style={{color:"white",textDecoration: "none"}}>Home</Link>
        <Link to="/about" style={{color:"white",textDecoration: "none"}}>About</Link>
        <Link to="/contact" style={{color:"white",textDecoration: "none"}}>Contact</Link>
    </div>
  )
}

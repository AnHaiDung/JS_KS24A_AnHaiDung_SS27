import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div style={{display:"flex",flexDirection:"column"}}>
        <Navbar></Navbar>
        <div style={{display:"flex", flexDirection:"column", textAlign:"center", padding:"36px"}}>
            <h3>Gioi thieu ban than</h3>
            <p>Day la ung dung don gian giup ban tim hieu them ve toi</p>
        </div>
    </div>
  )
}

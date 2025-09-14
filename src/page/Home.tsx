import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div style={{display:"flex",flexDirection:"column"}}>
        <Navbar></Navbar>
        <div style={{display:"flex", flexDirection:"column", textAlign:"center", padding:"36px"}}>
            <h3>Chao mung den voi ung dung gioi thieu ban than</h3>
            <p>Day la ung dung don gian giup ban tim hieu them ve toi</p>
        </div>
    </div>
  )
}

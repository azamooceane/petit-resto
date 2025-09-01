import '../App.css'
import Formulaire from "./Formulaire.jsx"

function Registration() {
  return (
    <>
      <div className="hero min-h-screen bg-error"
        style={{
    backgroundImage:
      "url(src/assets/images/typical-french-restaurant-scene-tables-chairs.jpg)",
  }}
      >
        <Formulaire />
       </div>
    </>
  )
}

export default Registration

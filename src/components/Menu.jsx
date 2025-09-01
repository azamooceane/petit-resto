import '../App.css'
import Card from './Card'


function Menu() {

  return (
    <div className="bg-ghost py-16">
      <h2 className="text-4xl font-bold text-center text-error">Notre Menu</h2>
      <p className="text-center  mt-2">Découvrez nos spécialités préparées avec passion ❤️</p>

        <Card/>
    </div>
  )
}

export default Menu

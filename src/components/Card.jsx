import '../App.css'
import menu from '../menu.json'


function Card(){
    return(
        <>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-10 container mx-auto px-4">
        {menu.map(item => (
          <div 
            key={item.id} 
            className="card bg-white shadow-xl rounded-xl overflow-hidden hover:scale-105 transition duration-300"
          >
            <figure className="relative">
              <img src={item.img} alt={item.title} className="h-48 w-full object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-error/90 text-white text-center py-1 font-semibold">
                {item.price}
              </div>
            </figure>
            <div className="card-body p-5 text-center">
              <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
              <div className="flex justify-center gap-3 mt-4">
                <button className="btn btn-outline btn-error btn-sm">Commander</button>
                <button className="btn btn-error btn-sm text-white">Voir</button>
              </div>
            </div>
          </div>
        ))}
      </div>
        
        </>
    )
}

export default Card
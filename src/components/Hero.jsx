import '../App.css'

function Hero() {
  return (
    <>
    <div
  className="hero min-h-[70vh]"
  style={{
    backgroundImage:
      "url(src/assets/images/freepik__the-style-is-candid-image-photography-with-natural__16417.jpeg)",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-3xl p-10 rounded-2xl bg-black/50">
      <h1 className="mb-5 text-5xl font-bold text-error">Bienvenue au Petit Resto</h1>
      <p className=" text-lg py-6 md:text-xl text-gray-200">
        Cuisine raffinée, vins sélectionnés et ambiance chaleureuse. Decouvrez nos specialités!
      </p>
      
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
<button className="btn btn-outline btn-base-100 text-shadow-base-100 hover:btn-accent">Voir le menu</button> 
<button className="btn btn-outline btn-base-100 text-shadow-base-100 hover:btn-accent">Reserver maintenant</button>
    </div>
    </div>
  </div>
</div>
    </>
    )
}

export default Hero
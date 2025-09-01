import '../App.css'

function About() {
  return (
    <>
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
        
            <h2 className="text-4xl font-bold text-error">À propos</h2>

            <p className="py-4 text-lg text-gray-600">
              Le Petit Resto a été fondé en 2020 avec la vision de créer une
              expérience culinaire inoubliable. Notre équipe de chefs passionnés
              utilise des ingrédients frais et locaux pour préparer des plats qui
              ravissent les papilles. Nous proposons une cuisine authentique avec
              des produits de saison, dans un cadre chic et chaleureux.
              Venez savourer nos plats uniques. Nous croyons en l'importance de la
              communauté et nous nous engageons à offrir un service exceptionnel
              dans une ambiance conviviale et accueillante. Que vous veniez pour
              un dîner romantique ou une réunion de famille, nous avons hâte de
              vous accueillir.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
              <div className="p-4 rounded-xl bg-error/20 border border-error">
                <h3 className="font-semibold text-error">Produits Locaux</h3>
                <p className="text-sm text-gray-600">
                  Un engagement fort pour la qualité et la proximité.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-error/20 border border-error">
                <h3 className="font-semibold text-error">Menu de Saison</h3>
                <p className="text-sm text-gray-600">
                  Des recettes qui changent selon l’inspiration et la saison.
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <img
              className="rounded-lg shadow-lg"
              src="src/assets/images/glenov-brankovic-e4B5AvA7Jqo-unsplash.jpg"
              alt="restaurant interior"
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default About

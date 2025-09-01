import '../App.css'

function Formulaire() {
    return (
        <>
        <div className="hero-overlay"></div>
        <div className="hero-content flex-col lg:flex-row">
          
          {/* Texte d'accueil */}
          <div className="text-center lg:text-left text-white max-w-lg">
            <h1 className="text-5xl font-bold">Réservez Votre Table</h1>
            <p className="py-6 text-lg">
              Vivez une expérience culinaire unique.  
              Remplissez le formulaire ci-dessous pour confirmer votre réservation.
            </p>
            <img src="src/assets/images/bibimbap.png" alt="logo" className="w-50 mx-auto lg:mx-0 space-x-4"/>
          </div>
        
          <div className="card  shadow-xl w-full max-w-md rounded-2xl bg-neutral/50   hover:scale-105">
            <div className="card-body">
              <h2 className="card-title text-error justify-center">
                Formulaire de Réservation
              </h2>

            
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text text-base-100">Nom complet</span>
                </div>
                <input type="text" placeholder="Votre nom" className="input input-bordered w-full" />
              </label>

              {/* Email */}
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text text-base-100">Email</span>
                </div>
                <input type="email" placeholder="exemple@email.com" className="input input-bordered w-full" />
              </label>

              {/* Téléphone */}
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text text-base-100">Téléphone</span>
                </div>
                <input type="tel" placeholder="Numéro de téléphone" className="input input-bordered w-full" />
              </label>

              {/* Message */}
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text text-base-100">Message</span>
                </div>
                <textarea className="textarea textarea-bordered w-full" placeholder="Vos demandes spéciales..."></textarea>
              </label>


              {/* Montant */}
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text text-base-100">Montant à payer (FCFA)</span>
                </div>
                <input type="number" placeholder="Ex: 15000" className="input input-bordered w-full" />
              </label>

              {/* Moyen de paiement */}
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text text-base-100">Moyen de paiement</span>
                </div>
                <select className="select select-bordered w-full">
                  <option disabled selected>Choisissez un mode de paiement</option>
                  <option>Mobile Money</option>
                  <option>Carte Bancaire</option>
                  <option>PayPal</option>
                  <option>Espèces</option>
                </select>
              </label>

              {/* Bouton */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4 ">
                <button className="btn btn-outline btn-secondary text-white font-bold w-full hover:btn-accent">
                  Confirmer ma réservation
                </button>
              </div>
            </div>
            </div>
            </div>
            
        </>
       
    )
}

export default Formulaire
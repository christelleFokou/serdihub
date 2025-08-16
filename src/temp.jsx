import { useState } from "react";

const steps = [
  { label: "Infos personnelles" },
  { label: "Sécurité" },
  { label: "Préférences" },
];

export default function InscriptionEtapesTemplate() {
  const [step, setStep] = useState(0);
  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div>
      <div className="min-h-screen bg-emerald-50 flex flex-col justify-center items-center px-2">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
          {/* Barre de progression */}
          <div className="mb-6">
            <div className="flex justify-between mb-2">
            {steps.map((s, i) => (
              <div
                key={i}
                className={`text-xs font-semibold ${
                  i === step
                    ? "text-emerald-700"
                    : "text-slate-400"
                }`}
              >
                {s.label}
              </div>
            ))}
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full relative">
            <div
              className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Étapes du formulaire */}
        <form className="space-y-5">
          {step === 0 && (
            <>
              <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="prenom">
                  Prénom
                </label>
                <input
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Votre prénom"
                  id="prenom"
                  name="prenom"
                  type="text"
                  autoComplete="given-name"
                />
              </div>
              <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="nom">
                  Nom
                </label>
                <input
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Votre nom"
                  id="nom"
                  name="nom"
                  type="text"
                  autoComplete="family-name"
                />
              </div>
              <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="email">
                  Email
                </label>
                <input
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="exemple@email.com"
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                />
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="password">
                  Mot de passe
                </label>
                <input
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Votre mot de passe"
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                />
              </div>
              <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="password2">
                  Confirmer le mot de passe
                </label>
                <input
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  placeholder="Confirmez le mot de passe"
                  id="password2"
                  name="password2"
                  type="password"
                  autoComplete="new-password"
                />
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="notif">
                  Recevoir les notifications&nbsp;?
                </label>
                <select
                  id="notif"
                  name="notif"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                >
                  <option value="oui">Oui</option>
                  <option value="non">Non</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-900 font-medium mb-1" htmlFor="theme">
                  Thème préféré
                </label>
                <select
                  id="theme"
                  name="theme"
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                >
                  <option value="clair">Clair</option>
                  <option value="sombre">Sombre</option>
                </select>
              </div>
            </>
          )}

          {/* Navigation boutons */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              className={`flex items-center gap-1 px-5 py-2 rounded-lg font-medium transition text-emerald-700 hover:bg-emerald-100 ${
                step === 0 ? "invisible" : ""
              }`}
              onClick={() => setStep((s) => Math.max(s - 1, 0))}
            >
              {/* Flèche gauche / Previous */}
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <path d="M15 18l-6-6 6-6" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Précédent
            </button>
            {step < steps.length - 1 ? (
              <button
                type="button"
                className="flex items-center gap-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow transition"
                onClick={() => setStep((s) => Math.min(s + 1, steps.length - 1))}
              >
                Suivant
                {/* Flèche droite / Next */}
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <path d="M9 6l6 6-6 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ) : (
              <button
                type="button"
                className="flex items-center gap-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow transition"
              >
                Terminer
              </button>
            )}
          </div>
        </form>
      </div>
      <footer className="mt-8 text-slate-400 text-xs text-center">
        © {new Date().getFullYear()} Verset du Jour. Tous droits réservés.
      </footer>
    </div>

  </div>
  );
}
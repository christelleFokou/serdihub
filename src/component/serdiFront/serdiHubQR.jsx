import React from "react";
const COLORS = {
  blue: "#3BA4DC",
  green: "#66D3B4",
  yellow: "#FFF3C2",
  dark: "#1D1D1D",
  light: "#F7F9FA",
};

export default function SerdiHubQR() {
  const links = [
    {
      title: "Site officiel SERDI",
      url: "https://serdi-cm.com",
      description: "Découvrez notre site web officiel.",
      image: "logoSerdi.jpg",
    },
    {
      title: "Prise de rendez-vous",
      url: "https://serdi.example/rdv",
      description: "Planifiez un rendez-vous avec nos experts.",
      image: "https://cdn-icons-png.flaticon.com/512/709/709722.png", // calendrier
    },
    {
      title: "Demande de devis",
      url: "https://serdi.example/demarrer",
      description: "Obtenez un devis personnalisé rapidement.",
      image: "devis.jpg", // formulaire / document
    },
    {
      title: "WhatsApp direct",
      url: "https://wa.me/237692558400",
      description: "Contactez-nous directement via WhatsApp.",
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg", // icône WhatsApp
    },
    {
      title: "Localisation Google Maps",
      url: "https://maps.google.com/?q=SERDI%20Odza%20Borne-10",
      description: "Trouvez notre emplacement exact sur la carte.",
     image: "https://cdn-icons-png.flaticon.com/512/1250/1250686.png",
    },
    {
      title: "Réseaux sociaux",
      description: "Suivez-nous sur Facebook, LinkedIn, TikTok, etc.",
      subTitle: [
        {
          title: "Facebook",
          url: "https://www.facebook.com/DavidChristelle",
          image: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
        },
        {
          title: "LinkedIn",
          url: "https://www.linkedin.com/in/ChristelleDaryleFOKOUTETIEU",
          image: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
        },
        {
          title: "TikTok",
          url: "https://www.tiktok.com/@deav.c",
          image: "https://cdn-icons-png.flaticon.com/512/3046/3046121.png",
        },
      ],
    },
    {
      title: "Espace recrutement",
      url: "https://serdi.example/jobs",
      description: "Consultez nos offres d’emploi et rejoignez-nous.",
      image: "https://cdn-icons-png.flaticon.com/512/747/747376.png", // porte / recrutement
    },
    {
      title: "Connexion Wi-Fi invité",
      url: "",
      description: "Connectez-vous facilement au Wi-Fi invité.",
      image: "wifi.png", // icône wifi
    },
  ];

  return (
    <div style={{ backgroundColor: COLORS.green, color: COLORS.dark }}
    className="min-h-screen bg-white flex flex-col items-center px-6 py-12 text-gray-800 font-sans">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-[#0B2147] mb-2">Bienvenue chez SERDI</h1>
        <p className="text-lg max-w-xl mx-auto text-gray-600">
          Accédez à tous nos services essentiels en un seul endroit.
        </p>
      </header>

      <div className="w-full max-w-2xl">
        <ul className="space-y-8">
          {links.map((link, index) =>
            <li
                
              key={index}
              className="border bg-white border-[#0B2147] rounded-lg p-6 hover:shadow-lg transition-shadow flex justify-between items-center"
            >
              {link.subTitle && link.subTitle.length !== 0 ? (
                <div className="w-full">
                  <h2 className="text-2xl text-center font-bold text-[#0B2147] mb-4">{link.title}</h2>
                  <div className="flex justify-around mb-4">
                    {link.subTitle.map((reseau, idx) => (
                      <a
                        key={idx}
                        href={reseau.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center text-[#0B2147] hover:underline"
                        style={{ maxWidth: 100 }}
                      >
                        <img
                          src={reseau.image}
                          alt={`${reseau.title} icon`}
                          className="w-12 h-12 mb-2"
                          loading="lazy"
                        />
                        <span className="text-lg font-semibold">{reseau.title}</span>
                      </a>
                    ))}
                  </div>
                  {link.url && (
                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="block text-gray-600">
                      {link.description}
                    </a>
                  )}
                </div>
              ) : (
                <a
                  href={link.url || "#"}
                  target={link.url ? "_blank" : undefined}
                  rel={link.url ? "noopener noreferrer" : undefined}
                  className="flex justify-between items-center w-full text-gray-800 hover:text-[#0B2147] transition-colors"
                >
                  <div className="flex flex-col">
                    <h2 className="text-2xl font-bold mb-1">{link.title}</h2>
                    <p className="text-gray-600">{link.description}</p>
                  </div>
                  {link.image && (
                    <img
                      src={link.image}
                      alt={`${link.title} image`}
                      className="w-24 h-16 object-contain ml-4"
                    />
                  )}
                </a>
              )}
            </li>
          )}
        </ul>
      </div>

      <footer className="mt-16 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} SERDI - Tous droits réservés
      </footer>
    </div>
  );
}
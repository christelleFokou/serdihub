import { Link } from "react-router-dom";
import Inscription from "./Inscription";
import { QRCodeSVG } from 'qrcode.react'
import { QRCode } from 'react-qrcode-logo';

function AccueilEtap() {

  return (
    <>

      <section className="pb-10 mt-7 relative bg-emerald-50">
        <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10">
          <div className="text-center mx-auto max-w-2xl mb-12">
            <h1 className="font-bold text-black text-3xl md:text-5xl lg:text-6xl mb-4">
                Bienvenue sur 
              <p className="text-cyan-700">verset du jour !</p>
            </h1>
            <p className="text-lg text-black">
             Recevez des notifications quotidiennes de versets bibliques pour vous inspirer et vous guider 
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="bg-purple-200 rounded-xl p-6 flex items-center">
              <div className="flex-1">
                <h2 className="text-cyan-950 text-4xl font-bold mb-4">
                 Recevez chaque jour des versets inpirants pour vous encourager et vous accompagner dans votre
                 quotidien !
                </h2>
                <div className="flex justify-between">
                  <Link to="inscription">
                    <button className="flex m-auto gap-2 px-8 py-3 rounded-full bg-cyan-700 text-white hover:bg-cyan-900">
                      <svg
                        className="w-5 h-5 fill-current"
                        viewBox="0 -960 960 960"
                      >
                        <path d="M480-80Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552l84-84 56 56-180 180-180-180 56-56 84 84q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186q20-18 37-35l34-34q-5-10-8-21.5t-3-23.5q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29q-8 0-14.5-1t-13.5-3q-29 30-61.5 61T480-80Z" />
                      </svg>
                      <span>Essayez maintenant</span>
                    </button>
                  </Link>
                  <button className="flex m-auto gap-2 px-8 py-3 rounded-full bg-cyan-700 text-white hover:bg-cyan-900">
                    <svg
                      className="w-5 h-5 fill-current"
                      viewBox="0 -960 960 960"
                    >
                      <path d="M480-80Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552l84-84 56 56-180 180-180-180 56-56 84 84q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186q20-18 37-35l34-34q-5-10-8-21.5t-3-23.5q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29q-8 0-14.5-1t-13.5-3q-29 30-61.5 61T480-80Z" />
                    </svg>
                    <span>Scanner moi pour découvrir Serdi <span className="w-129 text-2xl text-">➡</span></span>
                
                  </button>
                   <div>
                      <QRCode
                      value="https://serdi-cm.com//serdihub"
                      size={200}
                      logoImage="/logoSerdiFont.png"
                      logoWidth={150}
                      logoHeight={150}
                      bgColor="#0B2147"
                      fgColor="#FFFFFF"

                      />
                    </div>
                  </div>
              </div>
            </div>
            </div>
        </div>    
      </section>
    </>
  );
}

export default AccueilEtap;

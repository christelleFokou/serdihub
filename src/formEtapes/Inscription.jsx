import React, { useState} from "react";
import { useForm, FormProvider } from "react-hook-form";
import {schema1} from "./etap1"
import {schema2} from "./etap2"
import {schema3} from "./etap3"
import Etap1 from "./etap1";
// import 'bootstrap/dist/css/bootstrap.min.css';
import Etap2 from "./etap2";
import Etap3 from "./etap3";
import emailjs from '@emailjs/browser';
import { yupResolver } from "@hookform/resolvers/yup";

// ---------------------différentes étapes du formulaire---------------------------

const steps = [
    {label: "infos perso"},
    {label: "Sécurité"},
    {label: "Préférences"},
]


export default function Inscription() { 
    const [step, setSetp] = useState(0);

    
    const prcntProgres = ((step + 1)/steps.length) * 100;
    
    const validationSchema = 
    step === 0 ? schema1 :
    step === 1 ? schema2 :
    schema3;
    
    const methods = useForm({resolver: yupResolver(validationSchema), mode : "onBlur",})
    const {handleSubmit, getValues} = methods;

    const clair = " w-[30%] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold  py-2  rounded-lg shadow mt-4 transition"
    const flou = " w-[30%] opacity-0";

    const incrementStep = () => {
        methods.trigger().then((isValid) => {
            if(isValid) {
                if(step < 2){
                    setSetp(step + 1)
                }else{
                    sendMessage()
                }
            }
        });
    }
    
    const décrémentStep = () =>{
        if(step > 0){
            setSetp(step - 1)
        }else{
            ""
        }
    }
    
    const onSubmit = data =>{
        console.log(data);
    }
    
    // -----------------------Parametres d'envoi email--------------------------------------------
    
        const REACT_APP_TEMPLATE_ID = "template_gjhxt9k";
        const REACT_APP_SERVICE_ID = "service_w0tq1hj";
        const REACT_APP_PUBLIC_KEY = "kW2Gef4-wijknYGJ7";
    
        const sendMessage = () =>{

                const values = getValues()
                console.log(values)
            emailjs.send(REACT_APP_SERVICE_ID, 
                REACT_APP_TEMPLATE_ID,{name : values.name, 
                                        email : values.email
                                        }, 
                REACT_APP_PUBLIC_KEY)
            .then((result) => {
                console.log(result.text);
                alert("Vous allez recevoir un email de confirmation  !");
            }).catch((error) => {
                console.log(error.response)
                alert("Erreur lors de l'envoi du message.");
            }); 
        }
    // ---------------------end Parametres d'envoi email--------------------------------------------

  return (
    <div className="min-h-screen bg-emerald-50 flex flex-col justify-center items-center px-2">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">

        {/* ---------------etapes--------------------- */}
        <div className="flex justify-around">
            {steps.map((state,index)=>(
                <div key={index} className={`
                    ${
                    index === step ? 
                    "text-green-500" : "text-gray-400"}
                `}> {state.label}
                </div>
            ))}
        </div>

        <div id="barre de progression" className="w-[full] h-2 border-1 rounded-lg border-green-400 ">
            <div id="qnte progression"  style={{width : `${prcntProgres}%`}} className={` transition-all duration-700 bg-green-500 rounded-lg h-[100%]`}>

            </div>
        </div>

        <h2 className="text-xl font-bold text-emerald-700 mb-2 text-center">
          Créer un compte
        </h2>
        <p className="text-slate-500 text-center text-sm mb-8">
          Rejoignez-nous pour recevoir chaque jour un verset qui vous inspire !
        </p>

        <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {step === 0 && (
                <div>
                    <Etap1/>
                </div>
            )}
            {step === 1 && (
                <div>
                    <Etap2/>
                </div>
            )}
            {step === 2 && (
                <div>
                    <Etap3/>
                </div>
            )}
        <div className="flex">

            {/* ---------------------bouton retrait----------------------------   */}
            <button
                type="button"
                onClick={décrémentStep}
                className={`
                            ${ step !== 0 ? clair : flou}                    
                    `}
            >
                { `${step !== 0 ? "retour" : "" }`}
            </button>

            {/* ---------------------bouton avancer-------------------   */}
                <button
                    type="button"
                    onClick={incrementStep}
                    className="w-[30%] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold  py-2 ml-[70%] rounded-lg shadow mt-4 transition"
                >
                    { `${step !== 2 ? "suivant" : "valider" }`}
                </button>
        </div>    
        </form>
        </FormProvider>

        <p className="text-sm text-center text-slate-500 mt-6">
          Déjà inscrit ?{" "}
          <a href="#" className="text-emerald-700 hover:underline font-medium">
            Se connecter
          </a>
        </p>
      </div>
      <footer className="mt-8 text-slate-400 text-xs text-center">
        © {new Date().getFullYear()} Verset du Jour. Tous droits réservés.
      </footer>
    </div>
  );
}
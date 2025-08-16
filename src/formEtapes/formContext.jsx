// import {useState, createContext, useContext } from "react"
// import { useState } from "react";

// const formulaireContext = createContext();

// export function useformulaireContext(){
//     return useContext(formulaireContext);
// }

// export function formulaireProvider({children}){
//         const [email,setEmail] = useState("");
//         const [namee,setName] = useState("");


// const updateNom = (newName) => {
//     setName(newName)
// }
// const updateEmail = (newEmail) => {
//     setEmail(newEmail)
// }
// const value = {namee,updateEmail,email,updateNom};
// return (
//     <formulaireContext.Provider value={value}>{children}</formulaireContext.Provider>
// )
// }
import React from 'react'
import * as yup from 'yup'  

export const Schema = yup.object().shape({
    'nom' : yup.string().required("Le nom est requis").max(20,"Maximun 20 caractères").matches(/^[a-zA-Z]+$/, "Le nom doit contenir uniquement des lettres"),
    'prenom' : yup.string().required("Le prénom est requis").max(20,"Maximun 20 caractères").matches(/^[a-zA-Z]+$/, "Le prénom doit contenir uniquement des lettres"),
    'adresseMail' : yup.string().required("L'adresse email est requise").email("L'adresse email doit être valide"),
    'adresse' : yup.string().required("L'adresse est requise"),
    'telephone' : yup.string().required("Le numéro de téléphone est requis").matches(/^[0-9]+$/, "Le numéro de téléphone doit contenir uniquement des chiffres"),
    'commentaire' : yup.string().required("Le commentaire est requis").max(500,"Maximun 500 caractères"),
    'role' : yup.string().required("Le rôle est requis").oneOf(['visiteur', 'client'], "Le rôle doit être 'visiteur' ou 'client'"),
})


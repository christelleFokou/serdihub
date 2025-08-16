import * as yup from 'yup';


export const ValidationSchema = yup.object({
    name : yup.string().required("le nom est requis")
        .matches(/[a-zA-Z]/, "le nom ne peut contenir que des lettres")
        .max(20,"maximun 20 caractères"),
    description : yup.string().required("la description est requis").max(500, "maximum 500 caractères"),
    prenom : yup.string().required("le prenom est requis").max(20,"maximun 20 caractères")
        .matches(/[a-zA-Z]/, "le prenom ne peut contenir que des lettres"),
    sujet : yup.string().required("le sujet est requis"),
    telephone : yup.string().required("telephone requis")
        .matches(/^\s*[0-9](?:[\s-]*\d{2}){4}$/, "telephone invalide"),
    email : yup.string().email("email invalide")
        .matches(/^\S+@\S+\.\S+$/, "email invalid"),
    budget : yup.string().required("le budget est requis")

})


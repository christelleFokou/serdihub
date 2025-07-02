import React, { useState } from "react";

function Ajoutstg() {
  const [nom, setNom] = useState('');
  const [type, setType] = useState('');
  const [motif, setMotif] = useState('');
  const [dateDonner, setDateDonner] = useState('');
  const [heureDonner, setHeureDonner] = useState('');
  const [dateDerealisation, setDateDerealisation] = useState('');

  const ajouterPenalite = () => {
    const personnes = JSON.parse(localStorage.getItem('personnes')) || [];
    const personneIndex = personnes.findIndex((personne) => personne.nom === nom);
    
    if (personneIndex !== -1) {
      personnes[personneIndex].penalites.push({
        type: type,
        motif: motif, 
        dateDonner: dateDonner,
        statut: "En attente",
        heureDonner: heureDonner,
        dateDerealisation: dateDerealisation
      });
      
      // Mise à jour du compteur
      personnes[personneIndex].Nbrepenaliter = personnes[personneIndex].penalites.length;
      localStorage.setItem('personnes', JSON.stringify(personnes));
      alert("La pénalité a été ajoutée");
      
      // Réinitialiser  les champs
      setNom('');
      setType('');
      setDateDonner('');
      setHeureDonner('');
      setDateDerealisation('');
      setMotif('');
    } else {
      alert("La personne n'existe pas");
      // Réinitialiser  les champs 
      setNom('');
      setType('');
      setDateDonner('');
      setHeureDonner('');
      setDateDerealisation('');
      setMotif('');
    }
  };

  const changeSelect = (event) => {
    setType(event.target.value);
  };

  return (
    <div>
      <h1>Ajouter pénalité</h1>
      <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom du concerné" />
      <select value={type} onChange={changeSelect}>
        <option value="">-Sélectionner le type de pénalité-</option>
        <option value="Devoir non fait">Devoir non fait</option>
        <option value="Retard">Retard</option>
        <option value="Autres">Autres</option>
      </select>
      <input type="text" value={motif} onChange={(e) => setMotif(e.target.value)} placeholder="Motif de la pénalité" />
      <label htmlFor="datedonne">Date donnée</label>
      <input type="date" value={dateDonner} onChange={(e) => setDateDonner(e.target.value)} placeholder="Date donnée" />
      <label htmlFor="heuredone">Heure donnée</label>
      <input type="time" value={heureDonner} onChange={(e) => setHeureDonner(e.target.value)} placeholder="Heure donnée" />
      <label htmlFor="datelim">date limite de réalisation</label>
      <input type="date" value={dateDerealisation} onChange={(e) => setDateDerealisation(e.target.value)} placeholder="Date limite de réalisation" />
      <button onClick={ajouterPenalite}>Ajouter pénalité</button>
    </div>
  );
}

export default Ajoutstg;
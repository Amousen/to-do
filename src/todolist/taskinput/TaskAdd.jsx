import React, { useState } from "react";
import styles from "./taskadd.module.css";

export default function TaskAdd({ addTache }) {
  const [textSaisi, setTextSaisi] = useState("");
  const [priorite, setPriorite] = useState("");


  // console.log(addTache);tas
  
  const recupText = (e) => {
    setTextSaisi(e.target.value);
  };

  const recupPriorite = (e) => {
    setPriorite(e.target.value);
  };

  const envoiText = (e) => {
    e.preventDefault();

    if (textSaisi.trim() && priorite) {
      addTache(textSaisi, priorite);
      setTextSaisi("");
      setPriorite("");
    }
  };

  return (
    <div className={styles.setionAjoutTache}>
      <div className={styles.addContent}>
        <h3>Ajouter vos tâches ici</h3>

        <form onSubmit={envoiText}>
          <input
            className={styles.inputs}
            onChange={recupText}
            type="text"
            value={textSaisi}
            placeholder="Quelle tâche devrait s'ajouter à la liste ?"
          />

          <div className={styles.contentInput} >
            <span>Priorité :

            <input
              type="radio"
              className={styles.radios}
              name="priorite"
              id="radio1"
              value="Basse"
              checked={priorite === "Basse"}
              onChange={recupPriorite}
            />
            <label className={priorite === "Basse" ? styles.activeBasse : styles.radio1} htmlFor="radio1">Basse</label>

            <input
              type="radio"
              className={styles.radios}
              name="priorite"
              id="radio2"
              value="Moyenne"
              checked={priorite === "Moyenne"}
              onChange={recupPriorite}
            />
            <label className={priorite === "Moyenne" ? styles.activeMoyenne : styles.radio2} htmlFor="radio2">Moyenne</label>

            <input
              type="radio"
              className={styles.radios}
              name="priorite"
              id="radio3"
              value="Importante"
              checked={priorite === "Importante"}
              onChange={recupPriorite}
            />
            <label className={priorite === "Importante" ? styles.activeImportante : styles.radio3} htmlFor="radio3">Importante</label>
           </span>
            <button className={styles.bAdd} type="submit">
              + Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
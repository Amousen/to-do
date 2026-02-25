import React from 'react'
import styles from './tasklist.module.css'
import trash from "../../assets/pngegg.png";

export default function Tasklist({deleteTask,listesTache}) {





    const listeTache = listesTache.map((task) =>(
        <li  className={styles.aspettask} key={task.id} >

            <span  
                className={task.priorite==="Basse"? styles.lBasse : 
                task.priorite==="Moyenne"? styles.lMoyenne : 
                styles.lImportante} >
                    {task.priorite}
            </span>
            
            <h4>{task.titre}</h4>

            
            <button className={styles.deleteBtn} type="submit" onClick={deleteTask}>
                <img src={trash} alt="Supprimer" />
            </button>
        </li>
    ))
    

    if (listesTache && listesTache.length > 0) {
       return (
            <div>
                <div className={styles.contentList}> 
                    <ul className={styles.nList}>
                        <p>Vous avez des taches a accomplir</p>
                        {listeTache}
                    </ul>
                </div>
            </div>
        ) 
    }
    return(
        <div>
            <div className={styles.contentList}> 
                <ul className={styles.nList}>
                    <h2>Vous n'avez aucune tache à accomplire</h2>
                    <div className={styles.vide}>
                        {/* <h1>0</h1> */}
                    </div>
                </ul>
            </div>
        </div>
    ) 
  
}

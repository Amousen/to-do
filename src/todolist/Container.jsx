import { useEffect, useState } from "react";
import Header from "./header/Header";
import TaskAdd from "./taskinput/TaskAdd";
import Tasklist from "./taskliste/Tasklist";
import styles from "./container.module.css";

function Container() {

  
  const [listesTache, setlistesTache] = useState(()=>{
    const storedTask = localStorage.getItem("Liste des tache");
    return storedTask ? JSON.parse(storedTask) : [];
  });

  useEffect(()=>{
    localStorage.setItem("Liste des taches", JSON.stringify(listesTache))
  })

  // const saveTLocal = (task) =>{
  //   localStorage.setItem('tasklidt', JSON.stringify(task))
  // }


  // fonction pour ajouter une tache
  const addTache = (titre, priorite) => {
    const newTache = {
      id: listesTache.length + 1,
      titre: titre,
      priorite: priorite,
      completed: false,
    };
    const updateTask = [...listesTache, newTache]
    setlistesTache(updateTask);
    // saveTLocal(updateTask)
  };
  

  const editTask = (id, completedvaluer) => {
    setlistesTache(
      listesTache.map((task) =>
        task.id === id ? { ...listesTache, completed: completedvaluer } : task,
      ),
    );
  };
  const deleteTask = (id) => {
    setlistesTache(listesTache.filter((task) => task.id !== id));
  };
  
  // const totalTask = () =>{
  //   const allTask = listesTache.length
  // }

  return (
    <>
      <div className=''>
        <Header />
        <div className={styles.ctnAll}>
          <TaskAdd addTache={addTache} />
          <Tasklist
            editTask={editTask}
            deleteTask={deleteTask}
            listesTache={listesTache}
          />
        </div>
      </div>
    </>
  );
}
export default Container;

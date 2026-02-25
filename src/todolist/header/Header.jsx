import styles from './header.module.css'

function Header() {
  return (
    <>
      <div className={styles.contentHeader}>
            <div className="">
                <h2>TaskMe</h2>
                <p>Application pour vos taches</p>
            </div>
            <code>V A-1.1</code>
      </div>
    </>
  );
}
export default Header;

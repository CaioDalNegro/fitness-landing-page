import styles from './DemoNotice.module.css';

// Aviso permanente de que o site é uma demonstração de portfólio
function DemoNotice() {
  return (
    <aside className={styles.notice} aria-label="Aviso">
      <p>
        <strong>Site de demonstração</strong> · dados ilustrativos
      </p>
    </aside>
  );
}

export default DemoNotice;

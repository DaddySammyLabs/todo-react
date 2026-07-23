import "./assets/styles/index.css";
import styles from "./App.module.css";
import useAppState from "./useAppState";

import texts from "./constants/texts";

import Header from "./components/header/Header";
import Todo from "./components/todo/Todo";

function App() {
  const { count, setCount, language, setLanguage } = useAppState();

  return (
    <>
      <Header
        texts={texts[language]}
        language={language}
        setLanguage={setLanguage}
      />
      <div className={styles.container}>
        <div className={styles.app}>
          <Todo />
        </div>
      </div>
    </>
  );
}

export default App;

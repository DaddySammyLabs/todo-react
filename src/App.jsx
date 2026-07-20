import { useState } from "react";
import "./assets/styles/index.css";
import styles from "./App.module.css";

import texts from "./constants/texts";
import useLanguage from "./providers/languages/useLanguage";

import Header from "./components/header/Header";

function App() {
  const [count, setCount] = useState(0);

  const { language, setLanguage } = useLanguage();

  return (
    <>
      <Header
        texts={texts[language]}
        language={language}
        setLanguage={setLanguage}
      />
      <div className={styles.container}>
        <div className={styles.app}>
          <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>
        </div>
      </div>
    </>
  );
}

export default App;

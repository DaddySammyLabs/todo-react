import { useState } from "react";

import useLanguage from "./providers/languages/useLanguage";

const useAppState = () => {
  const [count, setCount] = useState(0);

  const { language, setLanguage } = useLanguage();

  return {
    count,
    setCount,
    language,
    setLanguage,
  };
};

export default useAppState;

import styles from "./Header.module.css";

import useModal from "@/hooks/useModal";
import useTheme from "@/providers/theme/useTheme";

import ThemeSwitcher from "@/providers/theme/ThemeSwitcher";

import ModalMenu from "@/providers/languages/lang-uzb/modal-menu/ModalMenu";
import ButtonLangSwitcher from "@/providers/languages/lang-uzb/ButtonLangSwitcher";
import LanguageSwitcher from "@/providers/languages/lang-uzb/LangSwitcher";

function Header({ texts, language, setLanguage }) {
  const { theme, toggleTheme } = useTheme();
  const { isOpen, open, close } = useModal();

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.title}>{texts.title}</h1>

        <div className={styles.switchers}>
          <ThemeSwitcher theme={theme} toggleTheme={toggleTheme} />
          <ButtonLangSwitcher theme={theme} open={open} />
        </div>
      </div>
      <ModalMenu show={isOpen} onClose={close}>
        <LanguageSwitcher language={language} setLanguage={setLanguage} />
      </ModalMenu>
    </>
  );
}

export default Header;

// export function Users({ texts, items }) {
//   return <div>Users</div>;
// }

// export const Users = ({ texts, items }) => {
//   return <div>Users</div>;
// };

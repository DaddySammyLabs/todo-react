/* src/components/theme/ThemeSwitcher.jsx */

// import useTheme from "./useTheme";
// function SwitcherTheme() {
// const { theme, toggleTheme } = useTheme();

import "./ThemeSwitcher.css";

function SwitcherTheme({ theme, toggleTheme }) {
  return (
    <>
      <div className="switch-theme theme-mobile" onClick={toggleTheme}>
        <div className={`toggle toggle-mobile ${theme}`}>
          <img
            className="icon-toggle icon-toggle-mobile"
            src={
              theme === "light" ? "/icons/icon-sun.svg" : "/icons/icon-moon.png"
            }
            alt={theme}
          />
        </div>
      </div>
    </>
  );
}

export default SwitcherTheme;

// import "./SwitcherTheme.css";

// function SwitcherTheme({ theme, toggleTheme }) {
//   return (
//     <div className="switch-theme" onClick={toggleTheme}>
//       <div className={`toggle ${theme}`}>
//         {/* <span className="icon-toggle">{theme === "light" ? "☀️" : "🌙"}</span> */}
//         <span className="icon-toggle">{theme === "light" ? "☀︎" : "☾"}</span>
//       </div>
//     </div>
//   );
// }

// export default SwitcherTheme;

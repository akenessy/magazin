import { useEffect, useState } from 'react'

import Main from "./components/Main/Main";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
function App() {
  
    const [theme, setTheme] = useState(false)

    useEffect(() => {
        document.body.classList.add(theme ? 'dark-theme' : 'light-theme')
        document.body.classList.remove(!theme ? 'dark-theme' : 'light-theme')
    }, [theme])

  return (
    <>
      <Header theme={theme} setTheme={setTheme}/>
      <Main />
      <Footer theme={theme} />
    </>
  );
}

export default App;

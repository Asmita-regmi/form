import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './mystyle.css'
import MyRoutes from './MyRoutes'
import { MycontextProvider } from './Mycontext'
import { createContext, useState } from 'react'

export const ThemeContext = createContext()



function App() {
  const [theme , setTheme]=useState('DARK')


  return (
    <>
    <ThemeContext.Provider value={theme}>
    <MycontextProvider>
      <button style={{
        position:'fixed',
        top:'40px',
        right:'40px',
        zIndex:99
      }}
      onClick={() =>{
        if (theme=="LIGHT"){
          setTheme("DARK")
        }
        else{
          setTheme("LIGHT")
        }
      }}
       >{theme}</button>
      
      <MyRoutes/>
    </MycontextProvider>
    </ThemeContext.Provider>
    </>
  )
}

export default App

import React,{createContext} from 'react'

 export const Mycontext = createContext () 
 export const MycontextProvider =({children}) =>{


  return (

   <Mycontext.Provider value =" Hello"> {children}
   </Mycontext.Provider>


  )
}
import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Counter from './Counter'
import Staff from './Staff'
import Fetchdata from './Fetchdata'
import Data from './Data'

const MyRoutes = () => {
  return (
<BrowserRouter>
<Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/counter' element={<Counter/>}/>
    <Route path='/staff' element={<Staff/>}/>
    <Route path='/fetchdata' element={<Fetchdata/>}/>
    <Route path='/data/:id' element={<Data/>}/>
</Routes>
</BrowserRouter>
)
}

export default MyRoutes
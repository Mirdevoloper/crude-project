import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Create from './Component/Create'
import React from "react";
import {
    BrowserRouter as Router,
    Route,
    Routes,
} from "react-router-dom";
import Home from './Component/Home'
import Edit from './Component/Read'



function App() {


  return (

    <div>
      <h1 className="geeks">GeeksforGeeks </h1>
            <h3>CRUD App</h3>
            <Router>
                <Routes>
                    <Route path="/" element={<Home/>} />
                    <Route path="/create" element={<Create />}  />
                    <Route path="/edit"  element={<Edit />}   />
                    <Route path="/edit"  element={<Read />}   />
                                                                                                            
                </Routes>
            </Router>

      

    </div>

  )
}

export default App

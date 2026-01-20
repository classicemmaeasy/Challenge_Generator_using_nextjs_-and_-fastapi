// import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'

import './App.css'

import ClerkProviderWithRoutes from "./auth/ClerkProviderWithRoutes.jsx"
import {Routes, Route} from 'react-router-dom'
 

import {Layout} from "./layout/Layout.jsx"
import {ChallengeGenerator} from './challenge/ChallengeGenerator.jsx'
import {HistoryPanel} from "./history/HistoryPanel.jsx"
import {AutheticationPage} from './auth/AutheticationPage.jsx'

function App() {
  return <ClerkProviderWithRoutes>
    <Routes>
        <Route path="/sign-in/*" element={<AutheticationPage/>}/>
        <Route path="/sign-up/*" element={<AutheticationPage/>}/>
        <Route element={<Layout/>}>
            <Route path="/" element={<ChallengeGenerator/>}/>
            <Route path="/history" element={<HistoryPanel/>}/>
        </Route>
    </Routes>
    
  </ClerkProviderWithRoutes>
}

export default App

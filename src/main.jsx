import React from 'react'
import ReactDOM from 'react-dom/client'
// IMPORTANTE: Importar los estilos de Tailwind ANTES de la App
import './index.css' 
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
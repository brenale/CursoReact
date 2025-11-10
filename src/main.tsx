// erros e aviso no react nao afeta codigo
import { StrictMode } from 'react'
//Importa a função que cria a raiz do React dentro do HTML. (Nova API do React 18).
import { createRoot } from 'react-dom/client'
//Importa um arquivo CSS global, normalmente com estilos básicos da aplicação.
import './index.css'
//Importa o componente principal da sua aplicação, normalmente onde a interface começa.
import App from './App.tsx'

//✅ Importa os recursos necessários
//✅ Busca a div #root no HTML
//✅ Cria o React nessa div
//✅ Renderiza o componente <App /> dentro do <StrictMode></StrictMode>


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

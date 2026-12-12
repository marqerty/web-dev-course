import './App.css'
import { Authform } from './components/Authform/Authform'
import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'

export function App() {
  return (
    <>
      <Header />
      <main className="main">
        <Authform />
      </main>
      <Footer />
    </>
  )
}
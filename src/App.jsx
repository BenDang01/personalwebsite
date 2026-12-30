import About from './components/About'
import Cards from './components/Cards'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import NavBar from './components/NavBar'
import Projects from './components/Projects'

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Header />
        <About />
        <Cards />
        <Experience />
        <Projects />
        <Footer />
      </main>
    </>
  )
}

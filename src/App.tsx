import Header from './components/Header'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        <Skills />
      </main>
      <Footer />
    </div>
  )
}

export default App
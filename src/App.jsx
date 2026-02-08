import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Archive from './sections/Archive'
import Column from './sections/Column'
import Contact from './sections/Contact'

function App() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />
            <Hero />
            <About />
            <Archive />
            <Column />
            <Contact />

            <footer className="py-8 bg-slate-900 text-center text-slate-500 text-sm border-t border-slate-800">
                <p>&copy; {new Date().getFullYear()} AZIT. All rights reserved.</p>
            </footer>
        </main>
    )
}

export default App

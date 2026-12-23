import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'

export default function App() {
  const handleOpenModal = (title) => {
    console.log('openModal:', title)
  }

  return (
    <div className="antialiased selection:bg-brand-accent selection:text-white">
      <Header onOpenModal={handleOpenModal} />
      <Hero onOpenModal={handleOpenModal} />
    </div>
  )
}

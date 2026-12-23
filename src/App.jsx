import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Catalog from './components/Catalog.jsx'
import Calculator from './components/Calculator.jsx'
import About from './components/About.jsx'
import Footer from './components/Footer.jsx'
import Modal from './components/Modal.jsx'
import Toast from './components/Toast.jsx'

export default function App() {
  const [modal, setModal] = useState({ open: false, title: '' })
  const [toast, setToast] = useState({ visible: false, message: '' })

  const openModal = useCallback((title) => {
    setModal({ open: true, title })
  }, [])

  const closeModal = useCallback(() => {
    setModal((m) => ({ ...m, open: false }))
  }, [])

  const showToast = useCallback((message) => {
    setToast({ visible: true, message })
  }, [])

  const hideToast = useCallback(() => {
    setToast({ visible: false, message: '' })
  }, [])

  const handleFormSuccess = useCallback(
    (title) => {
      showToast(title || 'Заявка принята!')
    },
    [showToast]
  )

  return (
    <div className="antialiased selection:bg-brand-accent selection:text-white">
      <Header onOpenModal={openModal} />
      <main>
        <Hero onOpenModal={openModal} />
        <Catalog onOpenModal={openModal} />
        <Calculator onOpenModal={openModal} />
        <About />
      </main>
      <Footer onSubmitSuccess={handleFormSuccess} />

      <Modal
        isOpen={modal.open}
        title={modal.title}
        onClose={closeModal}
        onSubmitSuccess={handleFormSuccess}
      />
      <Toast
        visible={toast.visible}
        message={toast.message}
        onHide={hideToast}
      />
    </div>
  )
}

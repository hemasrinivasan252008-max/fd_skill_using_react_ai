
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

function Layout({ children }) {
  return (
    <div>
      <Navbar />

      <main>
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default Layout

import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './components/auth/AuthContext'
import { CartProvider } from './components/context/CartContext'
import { MemorialProvider } from './components/context/MemorialContext'
import { ProductProvider } from './components/context/ProductContext'
import AppRoutes from './routes/AppRoutes'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import './App.css'

function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <MemorialProvider>
              <div className="App">
                <Header />
                <main>
                  <AppRoutes />
                </main>
                <Footer />
              </div>
            </MemorialProvider>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
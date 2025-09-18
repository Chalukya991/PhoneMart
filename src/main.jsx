import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router'
import LoginPage from './login/loginPage/loginPage'
import ProductPage from './productFolder/productPage/productPage'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<LoginPage/>}/>
      <Route path='/product' element={<ProductPage/>}/>
    </Routes>
  </BrowserRouter>
)
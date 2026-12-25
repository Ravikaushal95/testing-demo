
import { Routes, Route, useLocation } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Registration from './component/Registration'
import Login from './component/Login'
import Navbar from './component/Navbar'
import CreateProduct from './component/CreateProduct';
import ViewProducts from './component/ViewProducts';
import EditProduct from './component/EditProduct';
import Layout from './component/Layout';
import Pagination from './component/Pagination'
import './App.css'

const App = () => {
  const { pathname } = useLocation()
  const paths = ['/', '/Login',]
  return (
    <>
      {paths.includes(pathname) && <Navbar />}
      <Routes>
        <Route path='/' element={<Registration />} />
        <Route path='/Login' element={<Login />} /> 
        <Route path='/view-product' element={<Layout><ViewProducts /></Layout>} />
        <Route path='/create-product' element={<Layout><CreateProduct /></Layout>} />
        <Route path='/edit-product/:_id' element={<Layout><EditProduct /></Layout>} />
        <Route path='/pagination' element={<Layout><Pagination /></Layout>} />

      </Routes>
    </>
  )
}

export default App

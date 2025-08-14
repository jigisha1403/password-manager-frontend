import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/footer'
import Navbar from './components/navbar'
import SignUp from './components/signup'
import Login from './components/login'
import Password from './components/passwords'
import DataTable from './components/datatable'
import './index.css'

function App() {

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path='/' element={<SignUp/>} />

        <Route path='/login' element={<Login/>} />

        <Route path='/passwords' element={<Password/>} />
        <Route path='/get' element={<DataTable/>} />
      </Routes>

      <Footer />
    </Router>
  )
}

export default App

import './App.css';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './Layout/MainLayout';
import Home from './Pages/Home/Home';
import CategoryPage from './Pages/Category/CategoryPage';
import CartPage from './Pages/Cart/Cart';
import Login from './Pages/Login/Login';
import Register from './Pages/Register/Register';
import ProtectedRoute from './Components/PrtdRut/ProtectedRoute';
import OrderHistory from './Pages/OrderHistory/OrderHistory';
import About from './Pages/About/About';
import Contact from './Pages/Contact/Contact';
import Privacy from './Pages/Privacy/Privacy';
import Terms from './Pages/Terms/Terms';


function App() {
  return (
    <Routes>
      {/* --- PUBLIC ROUTES --- */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<Register />} />

      <Route path="/about" element={<MainLayout><About /></MainLayout>} />
      <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
      <Route path="/terms" element={<MainLayout><Terms /></MainLayout>} />
      <Route path="/privacy" element={<MainLayout><Privacy /></MainLayout>} />

      {/* --- PRIVATE ROUTES (using your {children} pattern) --- */}
      <Route element={<ProtectedRoute />}>
        <Route path="/home" element={<MainLayout> <Home /> </MainLayout>} />
        <Route path='/category/:slug' element={<MainLayout><CategoryPage /></MainLayout>} />
        <Route path="/cart" element={<MainLayout><CartPage /></MainLayout>} />
        <Route path="/orders" element={<MainLayout><OrderHistory/></MainLayout>}/>
      </Route>
    </Routes>
  );
}

export default App;


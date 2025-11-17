import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CadastroCliente from "./pages/CadastroCliente";
import ListaClientes from "./pages/ListaClientes";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <Router>
      <nav style={{ margin: 20 }}>
        <Link to="/cadastro" style={{ marginRight: 15 }}>Cadastrar</Link>
        <Link to="/clientes">Lista</Link>
      </nav>

      <Routes>
        <Route path="/cadastro" element={<CadastroCliente />} />
        <Route path="/clientes" element={<ListaClientes />} />
      </Routes>
      
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}

export default App;

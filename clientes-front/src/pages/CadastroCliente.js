import ClienteForm from "../components/ClienteForm";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function CadastroCliente() {
  const clienteVazio = {
    nome: '', email: '', telefone: '', cpf: '',
    rua: '', numero: '', complemento: '', bairro: '',
    cidade: '', estado: '', dataNascimento: ''
  };

  function depoisSalvar() {
  }

  return (
    <div>
      <h2>Cadastrar Cliente</h2>
      <ClienteForm clienteInicial={clienteVazio} onSaved={depoisSalvar} />
      <ToastContainer />
    </div>
  );
}


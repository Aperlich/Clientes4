import { useEffect, useState } from "react";
import api from "../api";
import ClienteForm from "../components/ClienteForm";
import ImportarClientes from "../components/ImportarClientes";
import { toast } from "react-toastify";

const formatarData = (data) => {
  if (!data) return '';
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
};

const formatarTelefone = (telefone) => {
  if (!telefone) return '';
  return telefone.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
};

const formatarCpf = (cpf) => {
  if (!cpf) return '';
  return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
};

export default function ListaClientes() {
  const [clientes, setClientes] = useState([]);
  const [editando, setEditando] = useState(null);
  const [busca, setBusca] = useState("");
  const [ordenacao, setOrdenacao] = useState("asc");

  async function carregar() {
    const res = await api.get("/clientes");
    setClientes(res.data);
    setEditando(null);
  }

  async function deletar(id) {
    try {
      await api.delete(`/clientes/${id}`);
      toast.success("Cliente excluído com sucesso!", { autoClose: 3000 });
      carregar();
    } catch (err) {
      toast.error("Erro ao excluir cliente.", { autoClose: 3000 });
    }
  }

  useEffect(() => {
    if (editando) {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
  }, [editando]);

  useEffect(() => {
    carregar();
  }, []);

  const listaFiltrada = clientes
    .filter(c =>
      c.nome.toLowerCase().includes(busca.toLowerCase()) ||
      c.email.toLowerCase().includes(busca.toLowerCase()) ||
      c.cpf.includes(busca)
    )
    .sort((a, b) =>
      ordenacao === "asc"
        ? a.nome.localeCompare(b.nome)
        : b.nome.localeCompare(a.nome)
    );

  return (
    <div className="container">

      <h2>Lista de Clientes</h2>

      <ImportarClientes onFinish={carregar} />

      <div style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Buscar por nome, e-mail ou CPF..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          style={{ flex: 1 }}
        />

        <select value={ordenacao} onChange={e => setOrdenacao(e.target.value)}>
          <option value="asc">A → Z</option>
          <option value="desc">Z → A</option>
        </select>
      </div>

      {editando && (
        <ClienteForm clienteInicial={editando} onSaved={carregar} />
      )}

      <ul className="lista-clientes">
        {listaFiltrada.map((c) => (
          <li key={c.id} className="cliente-card">

            <div className="cliente-nome"><b>{c.nome}</b></div>

            <div className="cliente-info">{c.email}</div>

            <div className="cliente-info">
              {formatarTelefone(c.telefone)} — {formatarCpf(c.cpf)} — {formatarData(c.dataNascimento)}
            </div>

            <div className="cliente-info">
              {c.rua}, {c.numero} {c.complemento && ` - ${c.complemento}`}
              , {c.bairro}, {c.cidade} - {c.estado}
            </div>

            <div className="cliente-acoes">
              <button type="button" className="excluir" onClick={() => deletar(c.id)}>
                Excluir
              </button>
              <button className="editar" onClick={() => setEditando(c)}>Editar</button>
            </div>

          </li>
        ))}
      </ul>

    </div>
  );
}

import React, { useState, useEffect } from 'react';
import api from '../api';
import { toast } from "react-toastify";

export default function ClienteForm({ clienteInicial, onSaved }) {
  const [estados, setEstados] = useState([]);
  const [cidades, setCidades] = useState([]);
  const [cliente, setCliente] = useState({ ...clienteInicial });

  useEffect(() => {
    setCliente({ ...clienteInicial });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [clienteInicial]);

  useEffect(() => {
    fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
      .then(r => r.json())
      .then(setEstados);
  }, []);

  useEffect(() => {
    if (!cliente.estado) return;
    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${cliente.estado}/municipios`)
      .then(r => r.json())
      .then(setCidades);
  }, [cliente.estado]);

  async function salvar(e) {
    e.preventDefault();

    try {
      if (cliente.id) {
        await api.put(`/clientes/${cliente.id}`, cliente);
        toast.success("Cliente atualizado com sucesso!", { autoClose: 3000 });
      } else {
        await api.post(`/clientes`, cliente);
        toast.success("Cliente salvo com sucesso!", { autoClose: 3000 });

        setCliente({
          nome: '', email: '', telefone: '', cpf: '',
          rua: '', numero: '', complemento: '', bairro: '',
          cidade: '', estado: '', dataNascimento: ''
        });
      }

      onSaved();

    } catch (err) {
      const erros = err.response?.data;

      if (erros && typeof erros === "object") {
        Object.values(erros).forEach(msg => toast.error(msg, { autoClose: 3500 }));
      } else {
        toast.error("Erro ao salvar cliente.");
      }
    }
  }

  return (
    <form onSubmit={salvar} style={{ marginBottom: "20px" }}>

      <input placeholder="Nome *" value={cliente.nome || ""}
        onChange={e => setCliente({ ...cliente, nome: e.target.value })} />

      <input placeholder="Email *" value={cliente.email || ""}
        onChange={e => setCliente({ ...cliente, email: e.target.value })} />

      <input placeholder="Telefone * (apenas números)" value={cliente.telefone || ""}
        onChange={e => setCliente({ ...cliente, telefone: e.target.value })} />

      <input placeholder="CPF * (apenas números)" value={cliente.cpf || ""}
        onChange={e => setCliente({ ...cliente, cpf: e.target.value })} />

      <input placeholder="Rua *" value={cliente.rua || ""}
        onChange={e => setCliente({ ...cliente, rua: e.target.value })} />

      <input placeholder="Número *" value={cliente.numero || ""}
        onChange={e => setCliente({ ...cliente, numero: e.target.value })} />

      <input placeholder="Complemento" value={cliente.complemento || ""}
        onChange={e => setCliente({ ...cliente, complemento: e.target.value })} />

      <input placeholder="Bairro *" value={cliente.bairro || ""}
        onChange={e => setCliente({ ...cliente, bairro: e.target.value })} />

      <select value={cliente.estado || ""}
        onChange={e => setCliente({ ...cliente, estado: e.target.value, cidade: '' })}>
        <option value="">Estado *</option>
        {estados.map(e => <option key={e.id} value={e.sigla}>{e.sigla} - {e.nome}</option>)}
      </select>

      <select value={cliente.cidade || ""}
        onChange={e => setCliente({ ...cliente, cidade: e.target.value })}>
        <option value="">Cidade *</option>
        {cidades.map(c => <option key={c.id} value={c.nome}>{c.nome}</option>)}
      </select>

      <input type="date" value={cliente.dataNascimento || ""}
        onChange={e => setCliente({ ...cliente, dataNascimento: e.target.value })} />

      <button type="submit">
        {cliente.id ? "Atualizar" : "Salvar"}
      </button>

    </form>
  );
}

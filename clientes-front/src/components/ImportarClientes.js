import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function ImportarClientes({ onFinish }) {

  const [arquivo, setArquivo] = useState(null);

  function handleFile(e) {
    setArquivo(e.target.files[0]);
  }

  async function importarArquivo() {
    if (!arquivo) {
      toast.error("Selecione um arquivo!", { autoClose: 3000 });
      return;
    }

    const formData = new FormData();
    formData.append("file", arquivo);

    try {
      await axios.post("http://localhost:8081/clientes/importar", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      toast.success("Planilha importada com sucesso!", { autoClose: 3000 });

      if (onFinish) onFinish();
      setArquivo(null);

    } catch (error) {
      toast.error("Erro ao importar planilha.", { autoClose: 3000 });
    }
  }

  return (
    <div style={{ marginBottom: 20 }}>
      <h3>Importar Planilha</h3>

      <input type="file" accept=".xlsx" onChange={handleFile} />

      <button onClick={importarArquivo} style={{ marginLeft: 10 }}>
        Importar
      </button>
    </div>
  );
}

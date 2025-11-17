package com.exemplo.clientes.service;

import java.io.InputStream;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellType;
import org.apache.poi.ss.usermodel.DateUtil;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.exemplo.clientes.model.Cliente;
import com.exemplo.clientes.repository.ClienteRepository;

@Service
public class ClienteService {

    private final ClienteRepository clienteRepository;

    private final DateTimeFormatter[] POSSIVEIS_FORMATOS = new DateTimeFormatter[] {
            DateTimeFormatter.ofPattern("dd/MM/yyyy"),
            DateTimeFormatter.ofPattern("d/M/yyyy"),
            DateTimeFormatter.ofPattern("yyyy-MM-dd")
    };

    public ClienteService(ClienteRepository clienteRepository) {
        this.clienteRepository = clienteRepository;
    }

    public List<Cliente> listarTodos() {
        return clienteRepository.findAll();
    }

    public List<Cliente> buscarPorFiltro(String filtro) {
        return clienteRepository.buscarPorFiltro(filtro);
    }

    public Cliente buscarPorId(Long id) {
        return clienteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Cliente não encontrado"));
    }

    public Cliente salvar(Cliente cliente) {
        return clienteRepository.save(cliente);
    }

    public Cliente atualizar(Long id, Cliente clienteAtualizado) {
        Cliente cliente = buscarPorId(id);

        cliente.setNome(clienteAtualizado.getNome());
        cliente.setEmail(clienteAtualizado.getEmail());
        cliente.setTelefone(clienteAtualizado.getTelefone());
        cliente.setCpf(clienteAtualizado.getCpf());
        cliente.setRua(clienteAtualizado.getRua());
        cliente.setNumero(clienteAtualizado.getNumero());
        cliente.setComplemento(clienteAtualizado.getComplemento());
        cliente.setBairro(clienteAtualizado.getBairro());
        cliente.setCidade(clienteAtualizado.getCidade());
        cliente.setEstado(clienteAtualizado.getEstado());

        if (clienteAtualizado.getDataNascimento() != null) {
            cliente.setDataNascimento(clienteAtualizado.getDataNascimento());
        }

        return clienteRepository.save(cliente);
    }

    public void deletar(Long id) {
        clienteRepository.deleteById(id);
    }

    public List<String> importarPlanilha(MultipartFile file) throws Exception {
        List<String> mensagens = new ArrayList<>();

        try (InputStream is = file.getInputStream();
             Workbook workbook = new XSSFWorkbook(is)) {

            Sheet sheet = workbook.getSheetAt(0);

            for (int i = 1; i <= sheet.getLastRowNum(); i++) {

                Row row = sheet.getRow(i);
                if (row == null) continue;

                try {
                    Cliente c = new Cliente();

                    c.setNome(getCellString(row, 0));
                    c.setEmail(getCellString(row, 1));
                    c.setTelefone(getCellString(row, 2));
                    c.setCpf(getCellString(row, 3));
                    c.setDataNascimento(getCellLocalDate(row, 4));
                    c.setRua(getCellString(row, 5));
                    c.setNumero(getCellString(row, 6));
                    c.setComplemento(getCellString(row, 7));
                    c.setBairro(getCellString(row, 8));
                    c.setCidade(getCellString(row, 9));
                    c.setEstado(getCellString(row, 10));

                    clienteRepository.save(c);
                    mensagens.add("Linha " + (i + 1) + ": importada com sucesso.");

                } catch (Exception ex) {
                    mensagens.add("Linha " + (i + 1) + ": ERRO → " + ex.getMessage());
                }
            }
        }

        return mensagens;
    }

    private String getCellString(Row row, int index) {
        Cell cell = row.getCell(index);
        if (cell == null) return "";
        switch (cell.getCellType()) {
            case STRING -> {
                return cell.getStringCellValue().trim();
            }
            case NUMERIC -> {
                double d = cell.getNumericCellValue();
                long l = (long) d;
                return (d == l) ? String.valueOf(l) : String.valueOf(d);
            }
            case FORMULA -> {
                try { return cell.getStringCellValue().trim(); }
                catch (Exception e) { return String.valueOf(cell.getNumericCellValue()); }
            }
            default -> {
                return "";
            }
        }
    }

    private LocalDate getCellLocalDate(Row row, int index) {
        Cell cell = row.getCell(index);
        if (cell == null) return null;
        try {
            if (cell.getCellType() == CellType.NUMERIC && DateUtil.isCellDateFormatted(cell)) {
                return cell.getLocalDateTimeCellValue().toLocalDate();
            }
            String s = cell.getStringCellValue().trim();
            return tryParseDateFromString(s);
        } catch (Exception ignored) {}
        return null;
    }

    private LocalDate tryParseDateFromString(String s) {
        if (s == null || s.isEmpty()) return null;
        for (DateTimeFormatter fmt : POSSIVEIS_FORMATOS) {
            try { return LocalDate.parse(s, fmt); }
            catch (Exception ignored) {}
        }
        if (s.matches("\\d{8}")) {
            return LocalDate.parse(
                s.substring(0, 2) + "/" + s.substring(2, 4) + "/" + s.substring(4),
                DateTimeFormatter.ofPattern("dd/MM/yyyy")
            );
        }
        return null;
    }
}
package com.exemplo.clientes.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.exemplo.clientes.model.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {

    @Query("SELECT c FROM Cliente c WHERE " +
            "LOWER(c.nome) LIKE LOWER(CONCAT('%', :filtro, '%')) OR " +
            "LOWER(c.email) LIKE LOWER(CONCAT('%', :filtro, '%')) OR " +
            "LOWER(c.cpf) LIKE LOWER(CONCAT('%', :filtro, '%')) OR " +
            "LOWER(c.rua) LIKE LOWER(CONCAT('%', :filtro, '%')) OR " +
            "LOWER(c.bairro) LIKE LOWER(CONCAT('%', :filtro, '%')) OR " +
            "LOWER(c.cidade) LIKE LOWER(CONCAT('%', :filtro, '%')) OR " +
            "LOWER(c.estado) LIKE LOWER(CONCAT('%', :filtro, '%'))")
    List<Cliente> buscarPorFiltro(@Param("filtro") String filtro);
}

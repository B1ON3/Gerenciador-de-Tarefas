package com.example.taskmanager;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "tarefas")
public class Tarefa {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;
    private String titulo;
    private String descricao;
    private String status;
    private String categoria;

    public Tarefa () {

    }

    public String getTitulo() {
        return titulo;
    }
    public String getDescricao() {
        return descricao;
    }
    public String getStatus() {
        return status;
    }
    public String getCategoria() {
        return categoria;
    }
    public Long getId() {
        return id;
    }


    public void setTitulo (String titulo) {
        this.titulo = titulo;
    }
    public void setDescricao (String descricao) {
        this.descricao = descricao;
    }
    public void setStatus (String status) {
        this.status = status;
    }
    public void setCategoria (String categoria) {
        this.categoria = categoria;
    }
    public void setId (Long id) {
        this.id = id;
    }

}
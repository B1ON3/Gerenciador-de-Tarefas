package com.example.taskmanager;
import com.example.taskmanager.Tarefa;
import com.example.taskmanager.TarefaRepository;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class TarefaService {
    @Autowired
    private TarefaRepository repository;

    public List<Tarefa> listarTodas() {
        return repository.findAll();
    }
    public Optional<Tarefa> buscarPorId(Long id) {
        return repository.findById(id);
    }
    public Tarefa salvar(Tarefa tarefa) {
        return repository.save(tarefa);
    }
    public void deletar(Long id) {
        repository.deleteById(id);
    }
}

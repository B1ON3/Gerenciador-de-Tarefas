package com.example.taskmanager;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.taskmanager.Tarefa;


@Repository
public interface TarefaRepository extends JpaRepository<Tarefa, Long> {

}


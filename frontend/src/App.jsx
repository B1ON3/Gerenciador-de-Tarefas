import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [form, setForm] = useState({titulo: '', descricao: '', status: 'pendente', categoria: ''})

  useEffect(() => {
    buscarTarefas()
  }, [])

  const buscarTarefas = async () => {
    const resposta = await axios.get('http://localhost:8080/api/tarefas')
    setTarefas(resposta.data)
  }

  const criarTarefa = async () => {
    await axios.post('http://localhost:8080/api/tarefas', form)
    setForm({titulo: '', descricao: '', status: 'pendente', categoria: ''})
    buscarTarefas()
  }

  const deletarTarefa = async (id) => {
    await axios.delete(`http://localhost:8080/api/tarefas/${id}`)
    buscarTarefas()
  }

  return(
    <div>
        <h1>Tarefas</h1>
        <div>
            <input 
            placeholder='Titulo'
            value={form.titulo}
            onChange={(e) => setForm({...form, titulo: e.target.value})} />

            <input 
            placeholder='Descrição'
            value={form.descricao}
            onChange={(e) => setForm({...form, descricao: e.target.value})}/>

            <select value={form.status} onChange={(e) => setForm({...form, status: e.target.value})}>
                <option value="pendente">Pendente</option>
                <option value="em andamento">Em Andamento</option>
                <option value="concluida">Concluída</option>
            </select>

            <input placeholder='Categoria'
            value={form.categoria}
            onChange={(e) => setForm({...form, categoria: e.target.value})} />

            <button onClick={criarTarefa}>Criar Tarefa</button>
        </div>
        <p>Lista de Tarefas</p>
        <div>
            {tarefas.map((tarefa) => (
                <div key={tarefa.id} className="tarefa">
                    <h3>{tarefa.titulo}</h3>
                    <p>{tarefa.descricao}</p>
                    <span>{tarefa.status}</span>
                    <span>{tarefa.categoria}</span>
                    <button onClick={() => deletarTarefa(tarefa.id)}>Deletar Tarefa</button>
                </div>
            ))}
        </div>
    </div>
  )

}

export default App

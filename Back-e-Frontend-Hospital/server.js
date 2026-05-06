const express = require('express')
const path = require('path')
const app = express()
const PORT = 5500

const cors = require('cors')
app.use(express.json())
app.use(cors())
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`)
  next()
})

const pacientes = [
  { id: 1, nome: "João Silva" },
  { id: 2, nome: "Maria Souza" },
  { id: 3, nome: "Carlos Oliveira" },
  { id: 4, nome: "Ana Santos" },
  { id: 5, nome: "Pedro Lima" },
  { id: 6, nome: "Juliana Alves" },
  { id: 7, nome: "Fernanda Costa" },
  { id: 8, nome: "Rafael Pereira" },
  { id: 9, nome: "Bruna Rocha" },
  { id: 10, nome: "Lucas Martins" }
]

const medicos = [
  { id: 1, nome: "Dr. Roberto Costa", especialidade: "Cardiologia", crm: "12345/SP" },
  { id: 2, nome: "Dra. Patricia Gomes", especialidade: "Pediatria", crm: "12346/SP" },
  { id: 3, nome: "Dr. Anderson Silva", especialidade: "Orthopedia", crm: "12347/SP" },
  { id: 4, nome: "Dra. Camila Rocha", especialidade: "Ginecologia", crm: "12348/SP" },
  { id: 5, nome: "Dr. Marcelo Ferreira", especialidade: "Neurocirurgia", crm: "12349/SP" }
]

const consultas = [
  { id: 1, paciente: "João Silva", medico: "Dr. Roberto Costa", data: "2026-05-10", hora: "09:00", status: "Confirmada" },
  { id: 2, paciente: "Maria Souza", medico: "Dra. Patricia Gomes", data: "2026-05-11", hora: "10:30", status: "Confirmada" },
  { id: 3, paciente: "Carlos Oliveira", medico: "Dr. Anderson Silva", data: "2026-05-12", hora: "14:00", status: "Pendente" },
  { id: 4, paciente: "Ana Santos", medico: "Dra. Camila Rocha", data: "2026-05-13", hora: "11:00", status: "Confirmada" },
  { id: 5, paciente: "Pedro Lima", medico: "Dr. Marcelo Ferreira", data: "2026-05-14", hora: "15:30", status: "Cancelada" }
]

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'))
})

app.get('/pacientes', (req, res) => {
  res.json({ data: pacientes })
})

app.get('/medicos', (req, res) => {
  res.json({ data: medicos })
})

app.get('/consultas', (req, res) => {
  res.json({ data: consultas })
})

app.get('/usuarios', (req, res) => {
  res.json({ data: pacientes })
})

app.post('/pacientes', (req, res) => {
  const ultimoId = Math.max(...pacientes.map(p => p.id), 0)

  const novoPaciente = {
    id: ultimoId + 1,
    nome: req.body?.nome
  }

  pacientes.push(novoPaciente)
  res.status(201).json({ mensagem: 'Paciente cadastrado com sucesso', paciente: novoPaciente })
})

app.put('/pacientes/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const paciente = pacientes.find(p => p.id === id)
  
  if (!paciente) {
    return res.status(404).json({ erro: 'Paciente não encontrado' })
  }
  
  paciente.nome = req.body?.nome || paciente.nome
  res.json({ mensagem: 'Paciente atualizado com sucesso', paciente })
})

app.delete('/pacientes/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = pacientes.findIndex(p => p.id === id)
  
  if (index === -1) {
    return res.status(404).json({ erro: 'Paciente não encontrado' })
  }
  
  const paciente = pacientes.splice(index, 1)
  res.json({ mensagem: 'Paciente deletado com sucesso', paciente: paciente[0] })
})

app.post('/medicos', (req, res) => {
  const ultimoId = Math.max(...medicos.map(m => m.id), 0)
  
  const novoMedico = {
    id: ultimoId + 1,
    nome: req.body?.nome,
    especialidade: req.body?.especialidade,
    crm: req.body?.crm
  }
  
  medicos.push(novoMedico)
  res.status(201).json({ mensagem: 'Médico cadastrado com sucesso', medico: novoMedico })
})

app.put('/medicos/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const medico = medicos.find(m => m.id === id)
  
  if (!medico) {
    return res.status(404).json({ erro: 'Médico não encontrado' })
  }
  
  medico.nome = req.body?.nome || medico.nome
  medico.especialidade = req.body?.especialidade || medico.especialidade
  medico.crm = req.body?.crm || medico.crm
  res.json({ mensagem: 'Médico atualizado com sucesso', medico })
})

app.delete('/medicos/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = medicos.findIndex(m => m.id === id)
  
  if (index === -1) {
    return res.status(404).json({ erro: 'Médico não encontrado' })
  }
  
  const medico = medicos.splice(index, 1)
  res.json({ mensagem: 'Médico deletado com sucesso', medico: medico[0] })
})

app.post('/consultas', (req, res) => {
  const ultimoId = Math.max(...consultas.map(c => c.id), 0)
  
  const novaConsulta = {
    id: ultimoId + 1,
    paciente: req.body?.paciente,
    medico: req.body?.medico,
    data: req.body?.data,
    hora: req.body?.hora,
    status: req.body?.status || 'Pendente'
  }
  
  consultas.push(novaConsulta)
  res.status(201).json({ mensagem: 'Consulta cadastrada com sucesso', consulta: novaConsulta })
})

app.put('/consultas/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const consulta = consultas.find(c => c.id === id)
  
  if (!consulta) {
    return res.status(404).json({ erro: 'Consulta não encontrada' })
  }
  
  consulta.paciente = req.body?.paciente || consulta.paciente
  consulta.medico = req.body?.medico || consulta.medico
  consulta.data = req.body?.data || consulta.data
  consulta.hora = req.body?.hora || consulta.hora
  consulta.status = req.body?.status || consulta.status
  res.json({ mensagem: 'Consulta atualizada com sucesso', consulta })
})

app.delete('/consultas/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = consultas.findIndex(c => c.id === id)
  
  if (index === -1) {
    return res.status(404).json({ erro: 'Consulta não encontrada' })
  }
  
  const consulta = consultas.splice(index, 1)
  res.json({ mensagem: 'Consulta deletada com sucesso', consulta: consulta[0] })
})

app.use(express.static(path.join(__dirname)))

app.listen(PORT, () => {
  console.log(`API rodando na porta ${PORT}`)
})

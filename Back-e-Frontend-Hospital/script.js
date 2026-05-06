const BASE_URL = 'http://[::1]:5500'

function mostrarAba(aba) {
  document.getElementById('dados').style.display = aba === 'dados' ? 'block' : 'none'
  document.getElementById('cadastro').style.display = aba === 'cadastro' ? 'block' : 'none'

  document.getElementById('btn-dados').classList.toggle('active', aba === 'dados')
  document.getElementById('btn-cadastro').classList.toggle('active', aba === 'cadastro')
}

const ROUTE_MAP = {
  medicos: 'medicos',
  consultas: 'consultas',
  pacientes: 'pacientes',
  usuarios: 'usuarios'
}

function buscarDados(tipo, event) {
  if (event) event.preventDefault()

  const endpoint = ROUTE_MAP[tipo] || tipo
  const botoes = document.querySelectorAll('.sidebar button')
  botoes.forEach(botao => {
    const texto = botao.textContent.trim().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
    botao.classList.toggle('active', texto === tipo)
  })

  const tabela = document.getElementById('tabela')
  const thead = document.getElementById('thead')
  const tbody = document.getElementById('tbody')

  tabela.style.display = 'table'
  thead.innerHTML = ''
  tbody.innerHTML = ''

  fetch(`${BASE_URL}/${endpoint}`)
    .then(response => {
      if (!response.ok) throw new Error(`Status ${response.status}`)
      return response.json()
    })
    .then(json => {
      let data = Array.isArray(json) ? json : json.data ?? []
      if (!Array.isArray(data)) data = []

      if (data.length === 0) {
        tbody.innerHTML = '<tr><td class="no-data" colspan="6">Nenhum registro encontrado.</td></tr>'
        return
      }

      const columns = Object.keys(data[0])
      thead.innerHTML = `<tr>${columns.map(key => `<th>${key.replace(/([A-Z])/g, ' $1')}</th>`).join('')}<th>Ações</th></tr>`

      data.forEach(item => {
        const row = document.createElement('tr')
        columns.forEach(key => {
          const td = document.createElement('td')
          td.textContent = item[key] ?? ''
          row.appendChild(td)
        })
        
        const acoesTd = document.createElement('td')
        const btnEditar = document.createElement('button')
        btnEditar.className = 'small'
        btnEditar.textContent = 'Editar'
        btnEditar.onclick = () => editarPaciente(item.id, item.nome)
        
        const btnDeletar = document.createElement('button')
        btnDeletar.className = 'small'
        btnDeletar.style.background = '#dc2626'
        btnDeletar.textContent = 'Deletar'
        btnDeletar.onclick = () => deletarPaciente(item.id)
        
        acoesTd.appendChild(btnEditar)
        acoesTd.appendChild(document.createTextNode(' '))
        acoesTd.appendChild(btnDeletar)
        row.appendChild(acoesTd)
        
        tbody.appendChild(row)
      })
    })
    .catch(error => {
      tbody.innerHTML = `<tr><td class="no-data" colspan="6">Erro ao carregar dados: ${error.message}</td></tr>`
    })
}

function cadastrarPaciente() {
  const nome = document.getElementById('nome').value.trim()
  const cpf = document.getElementById('cpf').value.trim()
  const dataNascimento = document.getElementById('dataNascimento').value
  const telefone = document.getElementById('telefone').value.trim()

  if (idEmEdicao) {
    if (!nome) {
      alert('Preencha o nome antes de atualizar.')
      return
    }
    const url = `${BASE_URL}/pacientes/${idEmEdicao}`
    fetch(url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nome })
    })
      .then(response => response.json())
      .then(() => {
        alert('Paciente atualizado com sucesso!')
        document.getElementById('nome').value = ''
        document.getElementById('cpf').value = ''
        document.getElementById('dataNascimento').value = ''
        document.getElementById('telefone').value = ''
        idEmEdicao = null
        document.querySelector('button[onclick="cadastrarPaciente()"]').textContent = 'Cadastrar'
        mostrarAba('dados')
        buscarDados('pacientes')
      })
      .catch(() => {
        alert('Erro ao atualizar paciente. Tente novamente.')
      })
    return
  }

  if (!nome || !cpf || !dataNascimento || !telefone) {
    alert('Preencha todos os campos antes de cadastrar.')
    return
  }

  fetch(`${BASE_URL}/pacientes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ nome, cpf, dataNascimento, telefone })
  })
    .then(response => response.json())
    .then(() => {
      alert('Paciente cadastrado com sucesso!')
      document.getElementById('nome').value = ''
      document.getElementById('cpf').value = ''
      document.getElementById('dataNascimento').value = ''
      document.getElementById('telefone').value = ''
      mostrarAba('dados')
      buscarDados('pacientes')
    })
    .catch(() => {
      alert('Erro ao cadastrar paciente. Tente novamente.')
    })
}

let idEmEdicao = null

function editarPaciente(id, nome) {
  idEmEdicao = id
  document.getElementById('nome').value = nome
  mostrarAba('cadastro')
  document.querySelector('button[onclick="cadastrarPaciente()"]').textContent = 'Atualizar'
}

function deletarPaciente(id) {
  if (!confirm('Tem certeza que deseja deletar este paciente?')) {
    return
  }
  
  fetch(`${BASE_URL}/pacientes/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json'
    }
  })
    .then(response => response.json())
    .then(() => {
      alert('Paciente deletado com sucesso!')
      buscarDados('pacientes')
    })
    .catch(() => {
      alert('Erro ao deletar paciente. Tente novamente.')
    })
}

mostrarAba('dados')
buscarDados('pacientes')

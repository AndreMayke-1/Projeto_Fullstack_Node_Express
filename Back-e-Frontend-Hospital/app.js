const http = require('http')

let paciente = []
let medico = [{ id: 1, nome: "Dr João", crm: "123", especialidade: "Cardio" }]
let consulta = [
    { id: 1, id_paciente: 1, id_medico: 1, data: "2026-05-10", hora: "09:00", status: "Confirmada" }
]

const server = http.createServer((req, res) => {

    res.setHeader("Access-Control-Allow-Origin", "*")
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
    res.setHeader("Access-Control-Allow-Headers", "Content-Type")
    res.setHeader("Content-Type", "application/json")

    if (req.method === 'OPTIONS') {
        res.writeHead(204)
        return res.end()
    }

    // PACIENTES
    if (req.url === '/pacientes' && req.method === 'GET') {
        return res.end(JSON.stringify(paciente))
    }

    if (req.url === '/pacientes' && req.method === 'POST') {
        let body = ''
        req.on('data', chunk => body += chunk)
        req.on('end', () => {
            const novo = JSON.parse(body)
            novo.id = paciente.length + 1
            paciente.push(novo)
            res.end(JSON.stringify({ mensagem: "OK" }))
        })
        return
    }

    // MEDICOS
    if (req.url === '/medicos') {
        return res.end(JSON.stringify(medico))
    }

    // CONSULTAS
    if (req.url === '/consultas') {
        return res.end(JSON.stringify(consulta))
    }

    if (req.url.startsWith('/consultas/') && req.method === 'PUT') {
        let body = ''
        req.on('data', chunk => body += chunk)
        req.on('end', () => {
            const id = parseInt(req.url.split('/')[2])
            const dados = JSON.parse(body)

            const c = consulta.find(x => x.id === id)
            if (c) c.status = dados.status

            res.end(JSON.stringify({ mensagem: "Atualizado" }))
        })
        return
    }

    res.statusCode = 404
    res.end(JSON.stringify({ erro: "Rota não encontrada" }))
})

const PORT = 5500
server.listen(PORT, () => {
    console.log(`Servidor rodando em http://127.0.0.1:${PORT}`)
})
import express from 'express';

const app = express();
app.use(express.json()); // Necessário para a rota POST funcionar

// Dados em memória (Requisito da AV1)
let tarefas = [
    { id: 1, titulo: "Estudar Node.js", concluida: false },
    { id: 2, titulo: "Fazer a atividade do UNASP", concluida: true }
];

// Rota GET - Retorna todas as tarefas (Status 200)
app.get('/tarefas', (req, res) => {
    res.status(200).json(tarefas);
});

// Rota POST - Adiciona uma nova tarefa com validação (Status 201 e 400)
app.post('/tarefas', (req, res) => {
    const { titulo } = req.body;

    // Validação mínima obrigatória
    if (!titulo) {
        return res.status(400).json({ mensagem: "Título é obrigatório" });
    }

    const novaTarefa = {
        id: tarefas.length + 1,
        titulo: titulo,
        concluida: false
    };

    tarefas.push(novaTarefa);
    res.status(201).json(novaTarefa);
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
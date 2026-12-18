import fastify from 'fastify';
import cors from '@fastify/cors';
import connection from './database/connection';

const server = fastify();

server.register(cors, {
    origin: 'http://127.0.0.1:5501'
});

server.get('/produtos', async (req, res) =>{
    const [produtos] = await connection.query(
        'SELECT * FROM produtos'
    );

    return res.send(produtos);
});


server.post('/produtos', async (req, res) => {

    const dados: any = req.body;

    console.log("Dados recebidos:", dados);

    try {
        await connection.query(
            `INSERT INTO produtos (nome, marca, quantidade, categoria_id)
             VALUES (?, ?, ?, ?)`,
            [
                dados.nome,
                dados.marca,
                dados.quantidade,
                dados.categoria_id
            ]
        );

        console.log("Produto salvo no banco!");

        return res.send("Produto cadastrado!");

    } catch (erro) {
        console.log("Erro ao salvar:", erro);

        return res.status(500).send("Erro ao cadastrar produto!");
    }

});

server.listen({ port: 3333 }, () => {
    console.log("servidor ligado")
});
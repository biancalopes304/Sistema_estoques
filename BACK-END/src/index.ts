import fastify from 'fastify';
import cors from '@fastify/cors';
import connection from './database/connection.js';

const server = fastify();

server.register(cors, {
    origin: [
        'http://127.0.0.1:5501',
        'https://biancalopes304.github.io'
    ]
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
    console.log(erro);
    return res.status(500).send('Erro ao conectar com o banco!');
}

});


server.get('/teste-conexao', async (req, res) => {
    try {
        const [resultado] = await connection.query('SELECT 1');

        return res.send({
            mensagem: 'Conectado ao TiDB com sucesso!',
            resultado
        });

    } catch (erro) {
        console.log(erro);
        return res.status(500).send('Erro ao conectar com o banco!');
    }
});


server.get('/categorias', async (req, res) => {

    try {
        const [categorias] = await connection.query(
            'SELECT * FROM categorias'
        );

        return res.send(categorias);

    } catch (erro) {
        console.log(erro);
        return res.status(500).send('Erro ao buscar categorias');
    }

});

server.listen({
    port: Number(process.env.PORT) || 3333,
    host: '0.0.0.0'
}, () => {
    console.log("servidor ligado");
});
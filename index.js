const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send(`
    <h1> Loja On-line</h1>
    <p>Exemplo prático de HTTPS</p>
    <a href="/cadastro">Ir para cadastro/compra</a>
  `);
});

app.get('/cadastro', (req, res) => {
    res.send(`
        <h1>Finalizar Compra</h1>
        <form action="/finaliza" method="post">
          <label>Nome: </label><br>
          <input type="test" name="nome"><br><br>

          <label>E-mail:</label<br>
          <input type="test" Email="Email"><br><br>

          <label>

    `);
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

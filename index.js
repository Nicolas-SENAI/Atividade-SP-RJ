const http = require("http");
const porta = 3000;
const express = require("express"); //linha acrescentada
const morgan = require("morgan");
const app = express();

// configurações iniciais
app.use(morgan("dev"));
app.set("views", "./views");
app.set("view engine", "ejs");




// Rotas dos Estados:

app.get("/", (req, res) => {
  res.render("index", { title: "Inicio", mensagem: "Escolha um estado e escreva sua sigla no final do endereço do site.",
    exemplo: "Ex: http://localhost:3000/SP"
   });
});

app.get("/AC", (req, res) => {
  res.render("index", { title: "Estado Acre", mensagem: "Acre - AC", exemplo: ""  });
});

app.get("/AL", (req, res) => {
  res.render("index", { title: "Estado Alagoas", mensagem: "Alagoas - AL", exemplo: "" });
});

app.get("/AP", (req, res) => {
  res.render("index", { title: "Estado Amapá", mensagem: "Amapá - AP", exemplo: "" });
});

app.get("/AM", (req, res) => {
  res.render("index", { title: "Estado Amazonas", mensagem: "Amazonas - AM", exemplo: "" });
});

app.get("/BA", (req, res) => {
  res.render("index", { title: "Estado Bahia", mensagem: "Bahia - BA", exemplo: "" });
});

app.get("/CE", (req, res) => {
  res.render("index", { title: "Estado Ceará", mensagem: "Ceará - CE", exemplo: "" });
});

app.get("/DF", (req, res) => {
  res.render("index", { title: "Estado Distrito Federal", mensagem: "Distrito Federal - DF", exemplo: "" });
});

app.get("/ES", (req, res) => {
  res.render("index", { title: "Estado Espírito Santo", mensagem: "Espírito Santo - ES", exemplo: "" });
});

app.get("/GO", (req, res) => {
  res.render("index", { title: "Estado Goiás", mensagem: "Goiás - GO", exemplo: "" });
});

app.get("/MA", (req, res) => {
  res.render("index", { title: "Estado Maranhão", mensagem: "Maranhão - MA", exemplo: "" });
});

app.get("/MT", (req, res) => {
  res.render("index", { title: "Estado Mato Grosso", mensagem: "Mato Grosso - MT", exemplo: "" });
});

app.get("/MS", (req, res) => {
  res.render("index", { title: "Estado Mato Grosso do Sul", mensagem: "Mato Grosso do Sul - MS", exemplo: "" });
});

app.get("/MG", (req, res) => {
  res.render("index", { title: "Estado Minas Gerais", mensagem: "Minas Gerais - MG", exemplo: "" });
});

app.get("/PA", (req, res) => {
  res.render("index", { title: "Estado Pará", mensagem: "Pará - PA", exemplo: "" });
});

app.get("/PB", (req, res) => {
  res.render("index", { title: "Estado Paraíba", mensagem: "Paraíba - PB", exemplo: "" });
});

app.get("/PR", (req, res) => {
  res.render("index", { title: "Estado Paraná", mensagem: "Paraná - PR", exemplo: "" });
});

app.get("/PE", (req, res) => {
  res.render("index", { title: "Estado Pernambuco", mensagem: "Pernambuco - PE", exemplo: "" });
});

app.get("/PI", (req, res) => {
  res.render("index", { title: "Estado Piauí", mensagem: "Piauí - PI", exemplo: "" });
});

app.get("/RJ", (req, res) => {
  res.render("index", { title: "Estado Rio de Janeiro", mensagem: "Rio de Janeiro - RJ", exemplo: "" });
});

app.get("/RN", (req, res) => {
  res.render("index", { title: "Estado Rio Grande do Norte", mensagem: "Rio Grande do Norte - RN", exemplo: "" });
});

app.get("/RS", (req, res) => {
  res.render("index", { title: "Estado Rio Grande do Sul", mensagem: "Rio Grande do Sul - RS", exemplo: "" });
});

app.get("/RO", (req, res) => {
  res.render("index", { title: "Estado Rondônia", mensagem: "Rondônia - RO", exemplo: "" });
});

app.get("/RR", (req, res) => {
  res.render("index", { title: "Estado Roraima", mensagem: "Roraima - RR", exemplo: "" });
});

app.get("/SC", (req, res) => {
  res.render("index", { title: "Estado Santa Catarina", mensagem: "Santa Catarina - SC", exemplo: "" });
});

app.get("/SP", (req, res) => {
  res.render("index", { title: "Estado São Paulo", mensagem: "São Paulo - SP", exemplo: "" });
});

app.get("/SE", (req, res) => {
  res.render("index", { title: "Estado Sergipe", mensagem: "Sergipe - SE", exemplo: "" });
});

app.get("/TO", (req, res) => {
  res.render("index", { title: "Estado Tocantins", mensagem: "Tocantins - TO", exemplo: "" });
});









// Rota de erro
app.use((req, res) => {
  res.status(404).render("erro404");
});

app.listen(porta, () => {
  console.log("Servidor rodando");
  console.log("Endereco: http://localhost:" + porta);
});
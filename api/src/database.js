// Importando o pacote mongoose para facilitar a interação com o MongoDB
const mongoose = require('mongoose');

// String de conexão do MongoDB Atlas, lida da variável de ambiente MONGODB_URI (arquivo .env).
// Ela contém as credenciais, então nunca fica no código nem aparece no log.
const URI = process.env.MONGODB_URI;

// Ativando o modo de depuração do Mongoose, para exibir no console todas as queries que são executadas no banco.
mongoose.set('debug', true);

// Função assíncrona para estabelecer a conexão com o banco de dados MongoDB
const connectDB = async () => {
  try {
    // Tentando conectar ao banco de dados usando a URI fornecida.
    // O mongoose.connect() retorna uma Promise, por isso é usado await para aguardar a conclusão da operação.
    await mongoose.connect(URI);

    // Se a conexão for bem-sucedida, exibimos uma mensagem indicando que a conexão foi estabelecida com sucesso.
    console.log('Conectado ao DB - MongoDB Atlas');
  } catch (err) {
    // Caso ocorra algum erro durante a conexão, ele será capturado e exibido no console.
    console.error(err);
  }
};

// Chamando a função para tentar estabelecer a conexão com o banco de dados.
connectDB();

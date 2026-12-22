# Mundo Pet: Marketplace para Amantes de Animais

> **Status:** este é o meu TCC de 2024. A interface continua no ar em [tcc-mundo-pet-web.vercel.app](https://tcc-mundo-pet-web.vercel.app/), mas a API e o banco de dados foram desativados com o tempo, porque precisei usar esses recursos em projetos profissionais. Por isso, petshops, produtos e pagamentos não carregam mais na versão publicada. O código completo continua aqui.

## Descrição do Projeto

Mundo Pet é uma plataforma inovadora de e-commerce que conecta petshops e amantes de animais, criando um ecossistema onde todos ganham. Desenvolvido como Trabalho de Conclusão de Curso (TCC) na ETEC de Hortolândia, o projeto visa simplificar a compra de produtos para pets com uma experiência intuitiva e moderna.

## Diferenciais Únicos

- Modelo de negócio compartilhado: 10% de cada venda retorna para a plataforma
- Múltiplos petshops em uma única plataforma
- Pagamentos seguros via PayPal
- Interface moderna e responsiva

## Tecnologias Utilizadas

### Front-End
- React
- Redux (Gerenciamento de Estado)
- Formik (Formulários)
- Bootstrap/Tailwind CSS

### Back-End
- Node.js
- Express.js
- MongoDB
- Mongoose
- AWS (Hospedagem do Banco de Dados)

### Infraestrutura
- Vercel (Hospedagem)
- PayPal (Pagamentos)

## Funcionalidades Principais

- Create Recipient e Transactions (Back And)
- Catálogo de Produtos de Múltiplos Petshops
- Processamento de Pagamentos
- Visualização otimizada e unica para Petshops e Usuários

## Screenshots

![Splash](/pictureScreen/Splash.png)
![Home](/pictureScreen/Home.png)
![Petshop](/pictureScreen/Petshop.png)
![Sidebar](/pictureScreen/Sidebar.png)
![Cadastro](/pictureScreen/Cadastro.png)
![Checkout](/pictureScreen/Checkout.png)
![FinishedBuy](/pictureScreen/FinishedBuy.png)


## Instalação e Configuração

### Pré-requisitos
- Node.js (v14 ou superior)
- npm ou Yarn
- Conta MongoDB
- Credenciais PayPal

### Passos de Instalação

1. Clone o repositório
   ```bash
   git clone https://github.com/yyhago/pet-marketplace-etec.git
   ```

2. Configure as variáveis de ambiente da API: copie `api/.env.example` para `api/.env` e preencha `MONGODB_URI`, `PAYPAL_CLIENT_ID` e `PAYPAL_SECRET` (credenciais de sandbox do PayPal)

3. Inicie a API
   ```bash
   cd api
   npm install
   npm start
   ```

4. Em outro terminal, inicie o front-end
   ```bash
   cd web
   npm install
   npm start
   ```

## Deploy

- Front-End: Vercel
- Back-End: Vercel ou AWS
- Banco de Dados: MongoDB Atlas

## Como Contribuir

1. Faça um Fork do projeto
2. Crie uma Branch para sua Feature (`git checkout -b feature/NovaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona NovaFeature'`)
4. Push para a Branch (`git push origin feature/NovaFeature`)
5. Abra um Pull Request

## Licença

Distribuído sob a Licença MIT. Veja `LICENSE` para mais informações.

## Sobre o Desenvolvedor

Fiz o MundoPet em 2024 como TCC do técnico em Desenvolvimento de Sistemas na ETEC Hortolândia (Centro Paula Souza). Hoje sou Desenvolvedor Full Stack com foco em back-end, trabalhando com TypeScript, Node.js, NestJS, Next.js e PostgreSQL.

## Links Úteis

- [Portfólio do Desenvolvedor](https://portfoliodev-yhagofelipe.vercel.app/)
- [Repositório do Projeto no GitHub](https://github.com/yyhago/pet-marketplace-etec)
- [Apresentação do TCC](https://tcc-mundo-pet-web.vercel.app/)

## Contato

[yhago.felipe.teles@gmail.com]
[yhagofelipe]


---

**Feito por Yhago Felipe | Dev Full Stack**

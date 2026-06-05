# PDV-Barber-Whatsapp-Nevvik

Sistema completo de PDV (Ponto de Venda) para barbearias com integração WhatsApp. Permite o gerenciamento de serviços, agendamentos e pagamentos, além de interação com clientes via WhatsApp.

## 🚀 Funcionalidades

### Para a Empresa (Interface Web)
- ✅ Cadastro e gerenciamento de serviços (nome, descrição, preço, duração)
- ✅ Visualização de agendamentos em tempo real
- ✅ Processamento de pagamentos
- ✅ Interface administrativa intuitiva e responsiva
- ✅ Monitoramento de status da conexão WhatsApp

### Para o Cliente (WhatsApp)
- ✅ Visualização de serviços disponíveis
- ✅ Agendamento de serviços via chat
- ✅ Consulta de agendamentos
- ✅ Pagamento via WhatsApp
- ✅ Recebimento de comprovante de pagamento automaticamente

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- NPM ou Yarn
- WhatsApp Business ou WhatsApp pessoal

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/Jeffleyg/PDV-Barber-Whatsapp-Nevvik.git
cd PDV-Barber-Whatsapp-Nevvik
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente (opcional):
```bash
cp .env.example .env
```

4. Inicie o servidor:
```bash
npm start
```

## 📱 Configuração do WhatsApp

1. Ao iniciar o servidor pela primeira vez, um QR Code será exibido no terminal
2. Abra o WhatsApp no seu celular
3. Vá em **Configurações** > **Aparelhos conectados** > **Conectar um aparelho**
4. Escaneie o QR Code exibido no terminal
5. Aguarde a mensagem "WhatsApp Bot está pronto!"

## 💻 Como Usar

### Interface Web (PDV)

Acesse `http://localhost:3000` no seu navegador.

#### Cadastrar Serviços
1. Na aba **Serviços**, preencha o formulário com:
   - Nome do serviço (ex: Corte Masculino)
   - Descrição (ex: Corte com máquina e tesoura)
   - Preço (ex: 35.00)
   - Duração em minutos (ex: 30)
2. Clique em **Cadastrar Serviço**

#### Visualizar Agendamentos
1. Vá para a aba **Agendamentos**
2. Veja todos os agendamentos com detalhes completos

#### Processar Pagamentos Manuais
1. Vá para a aba **Pagamentos**
2. Informe o ID do agendamento
3. Confirme o valor
4. Selecione o método de pagamento
5. Clique em **Registrar Pagamento**

### WhatsApp (Cliente)

O cliente pode interagir com o bot enviando mensagens para o número conectado.

#### Comandos Principais:
- `menu` ou `início` - Exibe o menu principal
- `1` - Ver serviços disponíveis
- `2` - Agendar um serviço
- `3` - Ver meus agendamentos
- `4` - Realizar pagamento

#### Fluxo de Agendamento:
1. Cliente envia: `2` (agendar)
2. Bot lista os serviços disponíveis
3. Cliente escolhe o número do serviço
4. Cliente informa o nome completo
5. Cliente informa data/hora no formato: `DD/MM/YYYY HH:MM`
6. Bot confirma o agendamento e fornece o ID

#### Fluxo de Pagamento:
1. Cliente envia: `4` (pagar)
2. Cliente informa o ID do agendamento
3. Bot processa o pagamento
4. Cliente recebe o comprovante automaticamente

## 🏗️ Estrutura do Projeto

```
PDV-Barber-Whatsapp-Nevvik/
├── src/
│   ├── controllers/         # Controladores da API
│   │   ├── serviceController.js
│   │   ├── appointmentController.js
│   │   └── paymentController.js
│   ├── models/              # Modelo de dados
│   │   └── database.js
│   ├── routes/              # Rotas da API
│   │   ├── services.js
│   │   ├── appointments.js
│   │   └── payments.js
│   ├── services/            # Lógica de negócio
│   │   ├── serviceService.js
│   │   ├── appointmentService.js
│   │   ├── paymentService.js
│   │   └── whatsappService.js
│   └── server.js            # Servidor Express
├── public/                  # Interface web
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── index.html
├── .env.example             # Exemplo de variáveis de ambiente
├── .gitignore
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Serviços
- `POST /api/services` - Criar serviço
- `GET /api/services` - Listar todos os serviços
- `GET /api/services/:id` - Buscar serviço por ID
- `PUT /api/services/:id` - Atualizar serviço
- `DELETE /api/services/:id` - Excluir serviço

### Agendamentos
- `POST /api/appointments` - Criar agendamento
- `GET /api/appointments` - Listar todos os agendamentos
- `GET /api/appointments/:id` - Buscar agendamento por ID
- `PUT /api/appointments/:id/status` - Atualizar status do agendamento
- `GET /api/appointments/phone/:phone` - Buscar agendamentos por telefone

### Pagamentos
- `POST /api/payments` - Criar pagamento
- `POST /api/payments/:id/process` - Processar pagamento
- `GET /api/payments/:id` - Buscar pagamento por ID
- `GET /api/payments/:id/receipt` - Gerar comprovante

### Sistema
- `GET /api/health` - Verificar status do sistema e WhatsApp

## 🗄️ Banco de Dados

O sistema usa SQLite para armazenamento local. O banco de dados é criado automaticamente na primeira execução.

### Tabelas:
- **services** - Serviços oferecidos
- **appointments** - Agendamentos dos clientes
- **payments** - Pagamentos realizados

## 🔒 Segurança

- Validação de dados em todas as requisições
- Proteção contra SQL injection (prepared statements)
- Verificação de propriedade nos agendamentos (cliente só acessa seus próprios dados)

### Considerações de Produção

Para ambientes de produção, recomenda-se:
- Implementar rate limiting nos endpoints da API
- Usar HTTPS para todas as conexões
- Implementar autenticação e autorização para a interface administrativa
- Adicionar logging estruturado para auditoria
- Usar variáveis de ambiente para configurações sensíveis
- Implementar backup automático do banco de dados

## 🐛 Solução de Problemas

### QR Code não aparece
- Certifique-se de que não há sessões antigas em `.wwebjs_auth/`
- Delete a pasta e reinicie o servidor

### WhatsApp desconecta frequentemente
- Use uma conexão estável de internet
- Evite fazer logout no celular enquanto o bot está conectado

### Erro ao instalar dependências
- Atualize o Node.js para a versão mais recente
- Execute `npm cache clean --force` e tente novamente

## 📝 Licença

ISC

## 👥 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no GitHub.

---

Desenvolvido com ❤️ para facilitar a gestão de barbearias
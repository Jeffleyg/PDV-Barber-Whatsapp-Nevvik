# Guia de Integração WhatsApp

## 📱 Como Funciona o Bot WhatsApp

O sistema utiliza a biblioteca `whatsapp-web.js` que simula o WhatsApp Web para criar um bot automatizado que interage com os clientes.

## 🚀 Configuração Inicial

### 1. Primeira Conexão

Ao iniciar o servidor pela primeira vez, você verá um QR Code no terminal:

```bash
npm start
```

O terminal exibirá:
```
QR Code recebido, escaneie com WhatsApp:
█████████████████████████████████
█████████████████████████████████
████ ▄▄▄▄▄ █▀█ █▄▀▄▀ ▄▄▄▄▄ ████
████ █   █ █▀▀▀█ ▄ ▄ █   █ ████
...
```

### 2. Escanear QR Code

1. Abra o WhatsApp no seu celular
2. Toque em **⋮** (Android) ou **Configurações** (iOS)
3. Selecione **Aparelhos conectados**
4. Toque em **Conectar um aparelho**
5. Escaneie o QR Code exibido no terminal

### 3. Confirmação

Quando conectado com sucesso, você verá:
```
WhatsApp Bot está pronto!
```

## 💬 Comandos do Cliente

O cliente interage com o bot através de mensagens de texto. O bot responde automaticamente.

### Menu Principal

Para exibir o menu principal, o cliente envia:
- `menu`
- `início`
- `start`

**Resposta do Bot:**
```
🏪 PDV Barbearia - Menu Principal

Escolha uma opção:

1️⃣ Ver serviços disponíveis
2️⃣ Agendar um serviço
3️⃣ Meus agendamentos
4️⃣ Realizar pagamento

Digite o número da opção desejada.
```

## 🔄 Fluxos de Interação

### 1. Ver Serviços Disponíveis

**Cliente envia:** `1`

**Bot responde:**
```
💈 Serviços Disponíveis:

1. Corte Masculino
   Corte tradicional com máquina e tesoura
   💰 R$ 35.00
   ⏱️ 30 minutos

2. Barba
   Aparar e modelar barba
   💰 R$ 25.00
   ⏱️ 20 minutos

3. Corte + Barba
   Pacote completo: corte e barba
   💰 R$ 55.00
   ⏱️ 45 minutos

Digite *2* para agendar um serviço.
```

### 2. Agendar um Serviço

**Passo 1:** Cliente envia `2`

**Bot responde:**
```
📅 Agendamento de Serviço

Serviços disponíveis:

1. Corte Masculino - R$ 35.00
2. Barba - R$ 25.00
3. Corte + Barba - R$ 55.00

Digite o número do serviço desejado:
```

**Passo 2:** Cliente envia `1` (número do serviço)

**Bot responde:**
```
Serviço selecionado: Corte Masculino

Por favor, informe seu nome completo:
```

**Passo 3:** Cliente envia `João Silva`

**Bot responde:**
```
Por favor, informe a data e hora desejada (formato: DD/MM/YYYY HH:MM):
```

**Passo 4:** Cliente envia `15/03/2024 14:30`

**Bot confirma:**
```
✅ Agendamento Confirmado!

Nome: João Silva
Serviço: Corte Masculino
Data/Hora: 15/03/2024 14:30
Valor: R$ 35.00

ID do Agendamento: 8e97076c-df01-4da2-8db5-c742592dc69c

Para realizar o pagamento, digite *4* e informe o ID do agendamento.
```

### 3. Ver Meus Agendamentos

**Cliente envia:** `3`

**Bot responde:**
```
📋 Seus Agendamentos:

━━━━━━━━━━━━━━━━━━━━
ID: 8e97076c-df01-4da2-8db5-c742592dc69c
Serviço: Corte Masculino
Data: 2024-03-15 14:30:00
Status: pending
Valor: R$ 35.00
━━━━━━━━━━━━━━━━━━━━
```

### 4. Realizar Pagamento

**Passo 1:** Cliente envia `4`

**Bot responde:**
```
💳 Realizar Pagamento

Por favor, informe o ID do agendamento que deseja pagar:
```

**Passo 2:** Cliente envia o ID: `8e97076c-df01-4da2-8db5-c742592dc69c`

**Bot processa e envia o comprovante:**
```
━━━━━━━━━━━━━━━━━━━━━━━━━━
   COMPROVANTE DE PAGAMENTO
━━━━━━━━━━━━━━━━━━━━━━━━━━

Cliente: João Silva
Telefone: 5511999999999

Serviço: Corte Masculino
Valor: R$ 35.00

Forma de Pagamento: whatsapp
Status: PAGO
Data: 2024-03-15 14:35:22

ID do Pagamento: 003989f0-1451-4a32-b444-f60128e099fc

━━━━━━━━━━━━━━━━━━━━━━━━━━
Obrigado pela preferência!
━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## 🔒 Segurança

### Validações Implementadas

1. **Verificação de Propriedade**: O cliente só pode visualizar e pagar seus próprios agendamentos (verificação por número de telefone)

2. **Validação de Dados**: 
   - Formato de data validado (DD/MM/YYYY HH:MM)
   - Serviço deve existir no sistema
   - Agendamento deve existir antes do pagamento

3. **Proteção contra Pagamento Duplicado**: Se um agendamento já foi pago, o bot informa e não permite pagamento duplicado

## 🛠️ Manutenção

### Sessão Persistente

O WhatsApp Web mantém a sessão salva localmente em `.wwebjs_auth/`. Isso significa que:
- Você não precisa escanear o QR Code toda vez
- A sessão permanece ativa mesmo após reiniciar o servidor
- Para desconectar: delete a pasta `.wwebjs_auth/` e reinicie

### Reconexão Automática

Se a conexão cair, o bot tentará reconectar automaticamente.

### Logs

Todos os eventos importantes são registrados no console:
- Mensagens recebidas
- Agendamentos criados
- Pagamentos processados
- Erros

## ⚠️ Limitações

1. **Um único número**: O bot funciona com um único número de WhatsApp por vez
2. **Dependência do WhatsApp Web**: Se o WhatsApp Web sofrer mudanças, pode ser necessário atualizar a biblioteca
3. **Sem mensagens em massa**: Este sistema não envia spam ou mensagens não solicitadas

## 🎯 Boas Práticas

1. **Use um número dedicado**: Preferencialmente use WhatsApp Business
2. **Mantenha o servidor estável**: Use serviços como PM2 para manter o processo rodando
3. **Monitore os logs**: Acompanhe os logs para detectar problemas
4. **Backup da sessão**: Faça backup da pasta `.wwebjs_auth/` regularmente

## 📞 Exemplo de Conversa Completa

```
Cliente: menu
Bot: [Menu Principal]

Cliente: 1
Bot: [Lista de Serviços]

Cliente: 2
Bot: [Iniciar Agendamento]

Cliente: 1
Bot: [Solicita Nome]

Cliente: Maria Santos
Bot: [Solicita Data/Hora]

Cliente: 20/03/2024 10:00
Bot: [Confirma Agendamento com ID]

Cliente: 4
Bot: [Solicita ID para Pagamento]

Cliente: [ID do agendamento]
Bot: [Comprovante de Pagamento]

Cliente: 3
Bot: [Lista Agendamentos do Cliente]
```

## 🚀 Próximos Passos

Possíveis melhorias futuras:
- Lembretes automáticos de agendamento
- Cancelamento de agendamentos via WhatsApp
- Envio de fotos/catálogo de serviços
- Integração com gateways de pagamento (PIX, cartão)
- Sistema de avaliação pós-atendimento
- Notificações para a barbearia quando novo agendamento é feito

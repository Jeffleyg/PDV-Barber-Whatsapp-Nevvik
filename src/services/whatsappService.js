const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const serviceService = require('./serviceService');
const appointmentService = require('./appointmentService');
const paymentService = require('./paymentService');

class WhatsAppService {
  constructor() {
    this.client = null;
    this.isReady = false;
    this.userSessions = new Map(); // Store user conversation state
  }

  initialize() {
    this.client = new Client({
      authStrategy: new LocalAuth(),
      puppeteer: {
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      }
    });

    this.client.on('qr', (qr) => {
      console.log('QR Code recebido, escaneie com WhatsApp:');
      qrcode.generate(qr, { small: true });
    });

    this.client.on('ready', () => {
      console.log('WhatsApp Bot está pronto!');
      this.isReady = true;
    });

    this.client.on('authenticated', () => {
      console.log('WhatsApp autenticado com sucesso!');
    });

    this.client.on('auth_failure', (msg) => {
      console.error('Falha na autenticação:', msg);
    });

    this.client.on('message', async (message) => {
      await this.handleMessage(message);
    });

    this.client.initialize();
  }

  async handleMessage(message) {
    const contact = await message.getContact();
    const phone = contact.number;
    const text = message.body.toLowerCase().trim();

    // Initialize session if not exists
    if (!this.userSessions.has(phone)) {
      this.userSessions.set(phone, { step: 'start' });
    }

    const session = this.userSessions.get(phone);

    try {
      // Main menu commands
      if (text === 'menu' || text === 'início' || text === 'start') {
        await this.sendMainMenu(message);
        session.step = 'start';
        return;
      }

      // List services
      if (text === '1' || text.includes('serviço')) {
        await this.listServices(message);
        return;
      }

      // Schedule appointment
      if (text === '2' || text.includes('agendar')) {
        await this.startScheduling(message, phone);
        return;
      }

      // Check appointments
      if (text === '3' || text.includes('meus agendamentos')) {
        await this.listUserAppointments(message, phone);
        return;
      }

      // Process payment
      if (text === '4' || text.includes('pagar')) {
        await this.startPayment(message, phone);
        return;
      }

      // Handle scheduling flow
      if (session.step === 'awaiting_service') {
        await this.selectService(message, phone, text);
        return;
      }

      if (session.step === 'awaiting_name') {
        session.client_name = message.body;
        session.step = 'awaiting_date';
        await message.reply('Por favor, informe a data e hora desejada (formato: DD/MM/YYYY HH:MM):');
        return;
      }

      if (session.step === 'awaiting_date') {
        await this.confirmAppointment(message, phone, text);
        return;
      }

      // Handle payment flow
      if (session.step === 'awaiting_payment_id') {
        await this.processPaymentRequest(message, phone, text);
        return;
      }

      // Default response
      await this.sendMainMenu(message);
    } catch (error) {
      console.error('Erro ao processar mensagem:', error);
      await message.reply('Desculpe, ocorreu um erro. Digite "menu" para começar novamente.');
    }
  }

  async sendMainMenu(message) {
    const menu = `
🏪 *PDV Barbearia - Menu Principal*

Escolha uma opção:

1️⃣ Ver serviços disponíveis
2️⃣ Agendar um serviço
3️⃣ Meus agendamentos
4️⃣ Realizar pagamento

Digite o número da opção desejada.
    `;
    await message.reply(menu);
  }

  async listServices(message) {
    try {
      const services = await serviceService.getAllServices();
      
      if (services.length === 0) {
        await message.reply('Nenhum serviço disponível no momento.');
        return;
      }

      let response = '💈 *Serviços Disponíveis:*\n\n';
      services.forEach((service, index) => {
        response += `${index + 1}. *${service.name}*\n`;
        response += `   ${service.description || 'Sem descrição'}\n`;
        response += `   💰 R$ ${parseFloat(service.price).toFixed(2)}\n`;
        response += `   ⏱️ ${service.duration} minutos\n\n`;
      });
      response += '\nDigite *2* para agendar um serviço.';
      
      await message.reply(response);
    } catch (error) {
      console.error('Erro ao listar serviços:', error);
      await message.reply('Erro ao buscar serviços. Tente novamente.');
    }
  }

  async startScheduling(message, phone) {
    const session = this.userSessions.get(phone);
    session.step = 'awaiting_service';
    
    try {
      const services = await serviceService.getAllServices();
      
      if (services.length === 0) {
        await message.reply('Nenhum serviço disponível para agendamento.');
        session.step = 'start';
        return;
      }

      let response = '📅 *Agendamento de Serviço*\n\n';
      response += 'Serviços disponíveis:\n\n';
      services.forEach((service, index) => {
        response += `${index + 1}. ${service.name} - R$ ${parseFloat(service.price).toFixed(2)}\n`;
      });
      response += '\nDigite o número do serviço desejado:';
      
      session.services = services;
      await message.reply(response);
    } catch (error) {
      console.error('Erro ao iniciar agendamento:', error);
      await message.reply('Erro ao iniciar agendamento. Tente novamente.');
      session.step = 'start';
    }
  }

  async selectService(message, phone, text) {
    const session = this.userSessions.get(phone);
    const serviceIndex = parseInt(text) - 1;

    if (isNaN(serviceIndex) || serviceIndex < 0 || serviceIndex >= session.services.length) {
      await message.reply('Número inválido. Por favor, escolha um número da lista.');
      return;
    }

    session.selected_service = session.services[serviceIndex];
    session.step = 'awaiting_name';
    
    await message.reply(`Serviço selecionado: *${session.selected_service.name}*\n\nPor favor, informe seu nome completo:`);
  }

  async confirmAppointment(message, phone, dateText) {
    const session = this.userSessions.get(phone);
    
    try {
      // Parse date (simple validation)
      const dateRegex = /(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})/;
      const match = dateText.match(dateRegex);
      
      if (!match) {
        await message.reply('Formato de data inválido. Use: DD/MM/YYYY HH:MM\nExemplo: 15/03/2024 14:30');
        return;
      }

      const [, day, month, year, hour, minute] = match;
      const appointmentDate = `${year}-${month}-${day} ${hour}:${minute}:00`;

      // Create appointment
      const appointment = await appointmentService.createAppointment({
        client_name: session.client_name,
        client_phone: phone,
        service_id: session.selected_service.id,
        appointment_date: appointmentDate
      });

      const confirmMsg = `
✅ *Agendamento Confirmado!*

Nome: ${session.client_name}
Serviço: ${session.selected_service.name}
Data/Hora: ${dateText}
Valor: R$ ${parseFloat(session.selected_service.price).toFixed(2)}

ID do Agendamento: ${appointment.id}

Para realizar o pagamento, digite *4* e informe o ID do agendamento.
      `;

      await message.reply(confirmMsg);
      
      // Reset session
      session.step = 'start';
      delete session.selected_service;
      delete session.client_name;
      delete session.services;
    } catch (error) {
      console.error('Erro ao confirmar agendamento:', error);
      await message.reply('Erro ao criar agendamento. Tente novamente.');
      session.step = 'start';
    }
  }

  async listUserAppointments(message, phone) {
    try {
      const appointments = await appointmentService.getAppointmentsByPhone(phone);
      
      if (appointments.length === 0) {
        await message.reply('Você não possui agendamentos.');
        return;
      }

      let response = '📋 *Seus Agendamentos:*\n\n';
      appointments.forEach((apt) => {
        response += `━━━━━━━━━━━━━━━━━━━━\n`;
        response += `ID: ${apt.id}\n`;
        response += `Serviço: ${apt.service_name}\n`;
        response += `Data: ${apt.appointment_date}\n`;
        response += `Status: ${apt.status}\n`;
        response += `Valor: R$ ${parseFloat(apt.price).toFixed(2)}\n`;
      });
      
      await message.reply(response);
    } catch (error) {
      console.error('Erro ao listar agendamentos:', error);
      await message.reply('Erro ao buscar agendamentos. Tente novamente.');
    }
  }

  async startPayment(message, phone) {
    const session = this.userSessions.get(phone);
    session.step = 'awaiting_payment_id';
    
    await message.reply('💳 *Realizar Pagamento*\n\nPor favor, informe o ID do agendamento que deseja pagar:');
  }

  async processPaymentRequest(message, phone, appointmentId) {
    const session = this.userSessions.get(phone);
    
    try {
      // Get appointment
      const appointment = await appointmentService.getAppointmentById(appointmentId.trim());
      
      if (!appointment) {
        await message.reply('Agendamento não encontrado. Verifique o ID e tente novamente.');
        return;
      }

      if (appointment.client_phone !== phone) {
        await message.reply('Este agendamento não pertence a você.');
        session.step = 'start';
        return;
      }

      // Check if payment already exists
      const existingPayment = await paymentService.getPaymentByAppointmentId(appointmentId.trim());
      
      if (existingPayment && existingPayment.status === 'completed') {
        await message.reply('Este agendamento já foi pago!');
        session.step = 'start';
        return;
      }

      // Create or process payment
      let payment;
      if (existingPayment) {
        payment = await paymentService.processPayment(existingPayment.id);
      } else {
        const newPayment = await paymentService.createPayment({
          appointment_id: appointmentId.trim(),
          amount: appointment.price,
          payment_method: 'whatsapp'
        });
        payment = await paymentService.processPayment(newPayment.id);
      }

      // Update appointment status
      await appointmentService.updateAppointmentStatus(appointmentId.trim(), 'confirmed');

      // Generate and send receipt
      const receipt = await paymentService.generateReceipt(payment.id);
      
      await message.reply(receipt.receipt_text);
      
      session.step = 'start';
    } catch (error) {
      console.error('Erro ao processar pagamento:', error);
      await message.reply('Erro ao processar pagamento. Tente novamente.');
      session.step = 'start';
    }
  }

  async sendMessage(phone, message) {
    if (!this.isReady) {
      throw new Error('WhatsApp client is not ready');
    }

    const chatId = `${phone}@c.us`;
    await this.client.sendMessage(chatId, message);
  }

  getClient() {
    return this.client;
  }
}

module.exports = new WhatsAppService();

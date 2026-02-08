# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Endpoints

### System Health

#### GET /health
Check system status and WhatsApp connection.

**Response:**
```json
{
  "status": "ok",
  "whatsapp": "connected" | "disconnected"
}
```

---

## Services

### GET /services
List all services.

**Response:**
```json
[
  {
    "id": "b911dd3a-291a-4cec-a73b-31348efbcb12",
    "name": "Corte Masculino",
    "description": "Corte tradicional com máquina e tesoura",
    "price": 35.00,
    "duration": 30,
    "created_at": "2024-03-15 10:00:00"
  }
]
```

### GET /services/:id
Get a specific service by ID.

**Response:**
```json
{
  "id": "b911dd3a-291a-4cec-a73b-31348efbcb12",
  "name": "Corte Masculino",
  "description": "Corte tradicional com máquina e tesoura",
  "price": 35.00,
  "duration": 30,
  "created_at": "2024-03-15 10:00:00"
}
```

### POST /services
Create a new service.

**Request Body:**
```json
{
  "name": "Corte Masculino",
  "description": "Corte tradicional com máquina e tesoura",
  "price": 35.00,
  "duration": 30
}
```

**Response:**
```json
{
  "id": "b911dd3a-291a-4cec-a73b-31348efbcb12",
  "name": "Corte Masculino",
  "description": "Corte tradicional com máquina e tesoura",
  "price": 35.00,
  "duration": 30
}
```

### PUT /services/:id
Update a service.

**Request Body:**
```json
{
  "name": "Corte Masculino Premium",
  "description": "Corte com máquina, tesoura e finalização",
  "price": 45.00,
  "duration": 40
}
```

**Response:**
```json
{
  "id": "b911dd3a-291a-4cec-a73b-31348efbcb12",
  "name": "Corte Masculino Premium",
  "description": "Corte com máquina, tesoura e finalização",
  "price": 45.00,
  "duration": 40
}
```

### DELETE /services/:id
Delete a service.

**Response:**
```json
{
  "message": "Service deleted successfully"
}
```

---

## Appointments

### GET /appointments
List all appointments with service details.

**Response:**
```json
[
  {
    "id": "8e97076c-df01-4da2-8db5-c742592dc69c",
    "client_name": "João Silva",
    "client_phone": "5511999999999",
    "service_id": "b911dd3a-291a-4cec-a73b-31348efbcb12",
    "appointment_date": "2024-03-15 14:30:00",
    "status": "pending",
    "created_at": "2024-03-10 10:00:00",
    "service_name": "Corte Masculino",
    "price": 35.00,
    "duration": 30
  }
]
```

### GET /appointments/:id
Get a specific appointment by ID.

**Response:**
```json
{
  "id": "8e97076c-df01-4da2-8db5-c742592dc69c",
  "client_name": "João Silva",
  "client_phone": "5511999999999",
  "service_id": "b911dd3a-291a-4cec-a73b-31348efbcb12",
  "appointment_date": "2024-03-15 14:30:00",
  "status": "pending",
  "created_at": "2024-03-10 10:00:00",
  "service_name": "Corte Masculino",
  "price": 35.00,
  "duration": 30
}
```

### GET /appointments/phone/:phone
Get all appointments for a specific phone number.

**Response:**
```json
[
  {
    "id": "8e97076c-df01-4da2-8db5-c742592dc69c",
    "client_name": "João Silva",
    "client_phone": "5511999999999",
    "service_id": "b911dd3a-291a-4cec-a73b-31348efbcb12",
    "appointment_date": "2024-03-15 14:30:00",
    "status": "confirmed",
    "created_at": "2024-03-10 10:00:00",
    "service_name": "Corte Masculino",
    "price": 35.00,
    "duration": 30
  }
]
```

### POST /appointments
Create a new appointment.

**Request Body:**
```json
{
  "client_name": "João Silva",
  "client_phone": "5511999999999",
  "service_id": "b911dd3a-291a-4cec-a73b-31348efbcb12",
  "appointment_date": "2024-03-15 14:30:00"
}
```

**Response:**
```json
{
  "id": "8e97076c-df01-4da2-8db5-c742592dc69c",
  "client_name": "João Silva",
  "client_phone": "5511999999999",
  "service_id": "b911dd3a-291a-4cec-a73b-31348efbcb12",
  "appointment_date": "2024-03-15 14:30:00",
  "status": "pending"
}
```

### PUT /appointments/:id/status
Update appointment status.

**Request Body:**
```json
{
  "status": "confirmed" | "pending" | "cancelled" | "completed"
}
```

**Response:**
```json
{
  "id": "8e97076c-df01-4da2-8db5-c742592dc69c",
  "status": "confirmed"
}
```

---

## Payments

### GET /payments/:id
Get payment details by ID.

**Response:**
```json
{
  "id": "003989f0-1451-4a32-b444-f60128e099fc",
  "appointment_id": "8e97076c-df01-4da2-8db5-c742592dc69c",
  "amount": 35.00,
  "payment_method": "pix",
  "status": "completed",
  "paid_at": "2024-03-15 14:35:22",
  "created_at": "2024-03-15 14:35:00"
}
```

### POST /payments
Create a new payment.

**Request Body:**
```json
{
  "appointment_id": "8e97076c-df01-4da2-8db5-c742592dc69c",
  "amount": 35.00,
  "payment_method": "pix" | "dinheiro" | "cartao_credito" | "cartao_debito" | "whatsapp"
}
```

**Response:**
```json
{
  "id": "003989f0-1451-4a32-b444-f60128e099fc",
  "appointment_id": "8e97076c-df01-4da2-8db5-c742592dc69c",
  "amount": 35.00,
  "payment_method": "pix",
  "status": "pending"
}
```

### POST /payments/:id/process
Process/complete a payment.

**Response:**
```json
{
  "id": "003989f0-1451-4a32-b444-f60128e099fc",
  "status": "completed"
}
```

### GET /payments/:id/receipt
Generate and retrieve payment receipt.

**Response:**
```json
{
  "receipt_id": "003989f0-1451-4a32-b444-f60128e099fc",
  "client_name": "João Silva",
  "client_phone": "5511999999999",
  "service_name": "Corte Masculino",
  "amount": 35.00,
  "payment_method": "pix",
  "status": "completed",
  "paid_at": "2024-03-15 14:35:22",
  "receipt_text": "━━━━━━━━━━━━━━━━━━━━━━━━━━\n   COMPROVANTE DE PAGAMENTO\n..."
}
```

---

## Error Responses

### 404 Not Found
```json
{
  "error": "Service not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Something went wrong!"
}
```

---

## Examples using cURL

### Create a Service
```bash
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Corte Masculino",
    "description": "Corte tradicional",
    "price": 35.00,
    "duration": 30
  }'
```

### Create an Appointment
```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "client_name": "João Silva",
    "client_phone": "5511999999999",
    "service_id": "SERVICE_ID_HERE",
    "appointment_date": "2024-03-15 14:30:00"
  }'
```

### Process a Payment
```bash
# Create payment
curl -X POST http://localhost:3000/api/payments \
  -H "Content-Type: application/json" \
  -d '{
    "appointment_id": "APPOINTMENT_ID_HERE",
    "amount": 35.00,
    "payment_method": "pix"
  }'

# Process payment
curl -X POST http://localhost:3000/api/payments/PAYMENT_ID_HERE/process
```

### Get Receipt
```bash
curl http://localhost:3000/api/payments/PAYMENT_ID_HERE/receipt
```

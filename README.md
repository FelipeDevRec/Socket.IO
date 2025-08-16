# Projeto Notificações em Tempo Real

## Estrutura
- **Backend (Node.js + Express + Socket.IO)**
  - Endpoint `POST /notify` para disparar notificações
  - Emite mensagens para clientes conectados via Socket.IO
- **Frontend (Angular + socket.io-client)**
  - Conecta-se ao servidor em tempo real
  - Recebe e exibe notificações em lista
  - Mantém histórico de notificações durante a sessão

## Execução

### Backend
```bash
cd backend
npm install
node server.js
```

### Frontend
```bash
cd frontend
npm install
ng serve
```

Acesse: [http://localhost:4200](http://localhost:4200)

### Testar envio de notificação
```bash
curl -X POST http://localhost:3000/notify -H "Content-Type: application/json" -d '{"message":"Teste!"}'
```

## Capturas de tela
![frontend](frontend.png)
![backend](backend.png)
![execucao](projetoRodando.png)
## Reflexão Técnica

### Diferenças entre WebSockets e HTTP
HTTP é orientado a requisição-resposta: o cliente solicita, o servidor responde.  
Já WebSockets permitem comunicação **bidirecional e persistente**, ideal para tempo real, como notificações e chats.

### Desafios de escalabilidade com WebSockets
Manter milhares de conexões abertas exige memória e CPU.  
O balanceamento de carga também é complexo, pois as conexões precisam ser roteadas de forma consistente.  
Soluções comuns incluem Redis ou message brokers para coordenar múltiplos servidores.

### Vantagens do Socket.IO sobre WebSockets puros
- Fallback automático se WebSockets não estiver disponível
- Reconexão automática de clientes
- API simples para broadcast e salas
- Melhor suporte cross-browser

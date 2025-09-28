require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const http = require('http');
const { Server } = require('socket.io');
const logRoutes = require('./routes/log');


const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });



app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/api/logs', logRoutes);


const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/logsdb';
console.log(MONGO_URI,"<<<<MONGO_URI")
mongoose.connect(MONGO_URI)
  .then(()=> console.log('Connected to MongoDB'))
  .catch(err=> console.error('Mongo error', err));


app.set('io', io);

app.get('/health', (req,res)=> res.send({ok:true}));

const PORT = process.env.PORT || 4000;
server.listen(PORT, ()=> console.log(`Server listening on ${PORT}`));

io.on('connection', (socket)=>{
  console.log('Client connected', socket.id);
  socket.on('disconnect', ()=> console.log('Client disconnected', socket.id));
});

const generator = require('./generator/generator');
generator.start(io);

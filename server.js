const express = require('express');
const cors = require('cors');
require('./config/firebase'); // solo importa, no inicialices aquí de nuevo

const app = express();
app.use(express.json());
app.use(cors());

const loginRoute = require("./routes/login");
const routes = require('./routes/routes');
const protectedRoute = require('./routes/protectedRoute'); // Asegúrate de que la ruta sea correcta
const edificiosRoutes = require('./routes/edificios');



app.use('/', routes);
app.use('/login', loginRoute);
app.use('/api', edificiosRoutes);
app.use('/api', protectedRoute); 



app.listen(5000, () => {
  console.log('Servidor backend corriendo en http://localhost:5000');
});

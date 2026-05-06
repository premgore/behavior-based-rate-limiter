const express = require('express');
const rateLimiter = require('./middleware/rateLimiter');
const routes = require('./routes/testRoutes');

const app = express();

app.use(rateLimiter);
app.use('/', routes);

app.listen(3000, () => console.log('Server running on port 3000'));

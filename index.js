const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const errorHandler = require('./middleware/error-handling');

const quotesRoutes = require('./routes/quotes');

const app = express();
app.use(bodyParser.json());
app.use(cors());

app.use('/api', quotesRoutes);

app.use(errorHandler);


app.listen(3000, () => {
    console.log('Listening On Port 3000');
});
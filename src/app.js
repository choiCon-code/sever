require('dotenv').config();
require('./config/db');

const express = require('express');
const cors = require('cors');
const router = require('./routes/index');

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

app.use(router);


app.listen(port, (err) => {
  if(err) {
    console.error(err);
    return;
  }
  console.log(`App listening on port ${port}`)
});



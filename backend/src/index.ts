//const express = require('express')
// const app = express

import app from './server'

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});


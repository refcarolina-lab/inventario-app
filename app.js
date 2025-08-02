
const express = require('express');
const xlsx = require('xlsx');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.get('/inventario', (req, res) => {
    const workbook = xlsx.readFile(path.join(__dirname, 'uploads', 'GP Inventory Stores INVENTARIO PROGRAMA.xls'));
    const sheetName = workbook.SheetNames[0];
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
    res.json(data);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

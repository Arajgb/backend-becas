const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

// Configuraciones iniciales
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Para que aguante los archivos PDF pesados

// Tu cadena de conexión (Tomada de image_7f52c2.png)
const MONGO_URI = "mongodb+srv://admin:pekopako@cluster0.aeatnbq.mongodb.net/?appName=Cluster0"; 

mongoose.connect(MONGO_URI)
    .then(() => console.log("✅ Conectado a MongoDB Atlas"))
    .catch(err => console.error("❌ Error de conexión:", err));

// Esquema Ampliado: Esto define qué datos se guardan en la nube
const AspiranteSchema = new mongoose.Schema({
    folio: String,
    matricula: String,
    nombre: String,
    carrera: String,
    beca: String,
    total: String,
    documento: String, // Aquí se guarda el PDF en formato Base64
    fechaRegistro: { type: Date, default: Date.now }
});

const Aspirante = mongoose.model('Aspirante', AspiranteSchema);

// RUTA PARA GUARDAR (POST)
app.post('/api/registrar', async (req, res) => {
    try {
        const nuevo = new Aspirante(req.body);
        await nuevo.save();
        res.status(201).send({ mensaje: "¡Guardado en la nube con éxito!" });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: "No se pudo guardar el registro" });
    }
});

// RUTA PARA LEER (GET) - Necesaria para el Panel Administrativo
app.get('/api/aspirantes', async (req, res) => {
    try {
        const lista = await Aspirante.find().sort({ fechaRegistro: -1 });
        res.json(lista);
    } catch (error) {
        res.status(500).send({ error: "Error al obtener los datos" });
    }
});

// Iniciar servidor
app.listen(3000, () => {
    console.log("🚀 Servidor corriendo en http://localhost:3000");
    console.log("Presiona Ctrl+C para detenerlo");
});
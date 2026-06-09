const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));
app.use(cors()); 

const MONGO_URI = "mongodb+srv://a24308051280545_db_user:cambiame0024@clinicavida.xy5qbsj.mongodb.net/?appName=ClinicaVida";

mongoose.connect(MONGO_URI)
  .then(() => console.log("¡Conectado exitosamente a MongoDB! 🚀"))
  .catch(err => console.error("Error al conectar a MongoDB:", err));

// PACIENTES
const PacienteSchema = new mongoose.Schema({
    id_paciente: String,
    nombre: String,
    edad: String,
    telefono: String,
    dni: String,
    nacimiento: String,
    grupo_sang: String,
    alergias: String,
    antecedentes: String,
    rfc: String,
    tel_emergencia: String,
    seguro: String
});
const Paciente = mongoose.model('Paciente', PacienteSchema);

app.post('/api/pacientes', async (req, res) => {
    try {
        const nuevoPaciente = new Paciente(req.body);
        await nuevoPaciente.save();
        res.json({ mensaje: "Paciente guardado en MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar en la base de datos" });
    }
});

app.get('/api/pacientes', async (req, res) => {
    try {
        const listaPacientes = await Paciente.find();
        res.json(listaPacientes);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener los pacientes" });
    }
});

//MEDICOS
const medicosSchema = new mongoose.Schema({
    id_medico: String,
    nombre_medico: String,
    especialidad: String,
    turno: String,
    num_colegiado: String,
    horario: String,
    correo: String,
    rfc: String,
    domicilio: String,
    telefono: String,
    seguro_med: String
});
const Medico = mongoose.model('medicos', medicosSchema);

app.post('/api/medicos', async (req, res) => {
    try {
        const nuevoMedico = new Medico(req.body);
        await nuevoMedico.save();
        res.json({ mensaje: "Médico guardado en MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar en la base de datos" });
    }
});

app.get('/api/medicos', async (req, res) => {
    try {
        const listaMedicos = await Medico.find();
        res.json(listaMedicos);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener los médicos" });
    }
});

//CITAS
const citasSchema = new mongoose.Schema({
    paciente_cita: String,
    medico_cita: String,
    motivo: String,
    fecha: String,
    hora: String
});
const Cita = mongoose.model('citas', citasSchema);

app.post('/api/citas', async (req, res) => {
    try {
        const nuevaCita = new Cita(req.body);
        await nuevaCita.save();
        res.json({ mensaje: "Cita guardada en MongoDB correctamente" });
    } catch (error) {
        res.status(500).json({ error: "No se pudo registrar en la base de datos" });
    }
});

app.get('/api/citas', async (req, res) => {
    try {
        const listaCitas = await Cita.find();
        res.json(listaCitas);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener las citas" });
    }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Servidor Backend corriendo en http://localhost:${PORT}`));
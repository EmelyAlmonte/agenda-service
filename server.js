const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const ARCHIVO_CONTACTOS = path.join(__dirname, "contactos.json");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

function leerContactos() {
  try {
    const data = fs.readFileSync(ARCHIVO_CONTACTOS, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function guardarContactos(contactos) {
  fs.writeFileSync(ARCHIVO_CONTACTOS, JSON.stringify(contactos, null, 2));
}

app.get("/agenda", (req, res) => {
  const contactos = leerContactos();
  res.json(contactos);
});

app.post("/agenda", (req, res) => {
  const { nombre, apellido, telefono } = req.body;

  if (!nombre || !apellido || !telefono) {
    return res.status(400).json({
      error: "Los campos nombre, apellido y telefono son obligatorios"
    });
  }

  const contactos = leerContactos();

  const nuevoContacto = {
    id: contactos.length > 0 ? contactos[contactos.length - 1].id + 1 : 1,
    nombre,
    apellido,
    telefono
  };

  contactos.push(nuevoContacto);
  guardarContactos(contactos);

  res.status(201).json(nuevoContacto);
});

app.listen(PORT, () => {
  console.log(`Servicio de agenda corriendo en http://localhost:${PORT}`);
  console.log(`GET  http://localhost:${PORT}/agenda`);
  console.log(`POST http://localhost:${PORT}/agenda`);
});

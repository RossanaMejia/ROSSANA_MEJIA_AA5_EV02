// server.js
// Servicio web simple para registro e inicio de sesión
// Autor: NOMBRE_APELLIDO

const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

// Middleware para leer JSON en las peticiones
app.use(bodyParser.json());

// Simulación de usuarios guardados en "base de datos"
const users = [
  { username: "admin", password: "1234" },
  { username: "usuario", password: "abcd" }
];

// Endpoint de registro (crea un nuevo usuario)
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  // Validación básica
  if (!username || !password) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  // Revisar si el usuario ya existe
  const exists = users.find(u => u.username === username);
  if (exists) {
    return res.status(400).json({ message: "El usuario ya existe" });
  }

  // Agregar usuario a la lista
  users.push({ username, password });
  res.json({ message: "Usuario registrado exitosamente" });
});

// Endpoint de login (autenticación)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Validación básica
  if (!username || !password) {
    return res.status(400).json({ message: "Faltan datos" });
  }

  // Buscar usuario
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    res.json({ message: "Autenticación satisfactoria ✅" });
  } else {
    res.status(401).json({ message: "Error en la autenticación ❌" });
  }
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

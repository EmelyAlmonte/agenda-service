const URL_API = "/agenda";

function ListaContactos({ contactos }) {
  return (
    <div>
      <h3>Listado de contactos</h3>
      <ul>
        {contactos.map((c, index) => (
          <li key={index}>{c.nombre} {c.apellido} - {c.telefono}</li>
        ))}
      </ul>
    </div>
  );
}

function FormularioContacto({ onAgregar }) {
  const [nombre, setNombre] = React.useState("");
  const [apellido, setApellido] = React.useState("");
  const [telefono, setTelefono] = React.useState("");

  function manejarSubmit() {
    if (!nombre || !apellido || !telefono) {
      alert("Por favor llena todos los campos");
      return;
    }
    onAgregar({ nombre, apellido, telefono });
    setNombre("");
    setApellido("");
    setTelefono("");
  }

  return (
    <div>
      <h3>Agregar contacto</h3>
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
      />
      <input
        type="text"
        placeholder="Apellido"
        value={apellido}
        onChange={e => setApellido(e.target.value)}
      />
      <input
        type="text"
        placeholder="Teléfono"
        value={telefono}
        onChange={e => setTelefono(e.target.value)}
      />
      <button onClick={manejarSubmit}>Agregar</button>
    </div>
  );
}

function App() {
  const [contactos, setContactos] = React.useState([]);

  function cargarContactos() {
    fetch(URL_API)
      .then(res => res.json())
      .then(data => setContactos(data))
      .catch(err => console.error("Error al cargar:", err));
  }

  function agregarContacto(contacto) {
    fetch(URL_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contacto)
    })
      .then(res => res.json())
      .then(() => cargarContactos())
      .catch(err => console.error("Error al agregar:", err));
  }

  React.useEffect(() => {
    cargarContactos();
  }, []);

  return (
    <div className="contenedor">
      <h1>Agenda de Contactos</h1>
      <FormularioContacto onAgregar={agregarContacto} />
      <ListaContactos contactos={contactos} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
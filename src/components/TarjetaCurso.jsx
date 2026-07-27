function TarjetaCurso({ nombre, descripcion, duracion }) {
  return (
    <div className="tarjeta">
      <h3>{nombre}</h3>
      <p>{descripcion}</p>
      <p><strong>Duración:</strong> {duracion}</p>
    </div>
  );
}

export default TarjetaCurso;
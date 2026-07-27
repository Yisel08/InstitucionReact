import TarjetaCurso from "../components/TarjetaCurso";

function Cursos() {
  return (
    <div>
      <h2>Cursos</h2>
      <p>Cursos ofrecidos por la institución.</p>

      <TarjetaCurso
        nombre="Análisis y Desarrollo de Software"
        descripcion="Aprende programación, bases de datos y desarrollo web."
        duracion="27 meses"
      />

      <TarjetaCurso
        nombre="Desarrollo Web con React"
        descripcion="Aprende a crear aplicaciones modernas con React."
        duracion="4 meses"
      />

      <TarjetaCurso
        nombre="Bases de Datos"
        descripcion="Diseño y administración de bases de datos."
        duracion="3 meses"
      />
    </div>
  );
}

export default Cursos;
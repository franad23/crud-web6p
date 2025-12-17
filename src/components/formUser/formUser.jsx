import { Button } from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Form from "react-bootstrap/Form";
import { obtenerSiguienteID } from "../../helpers";
import { useEffect, useState } from "react";

function FormUser({ usersList, setUsersList, id }) {
  const [currentUser, setCurrentUser] = useState({});
  const findUser = (arr, idToFind) => {
    return arr.find((elem) => elem.id === idToFind);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("ESTOY CREANDO");
    // const form = e.target;
    // const formData = new FormData(form);
    // const data = Object.fromEntries(formData.entries());
    // data.id = obtenerSiguienteID(usersList);
    // setUsersList((prev) => [...prev, data]);
    // e.target.reset();
  };

  const handleEdit = (e) => {
    e.preventDefault();
    console.log("ESTOY EDITANDO");
    // const form = e.target;
    // const formData = new FormData(form);
    // const data = Object.fromEntries(formData.entries());
  };

  useEffect(() => {
    if (id) {
      const setFindUser = () => {
        setCurrentUser(findUser(usersList, id));
      };
      setFindUser();
    }
  }, []);

  return (
    <form onSubmit={id ? handleEdit : handleSubmit}>
      <FloatingLabel controlId="floatingInput" label="Nombre" className="mb-3">
        <Form.Control type="text" name="name" defaultValue={currentUser.name} />
      </FloatingLabel>
      <FloatingLabel
        controlId="floatingPassword"
        label="Apellido"
        className="mb-3"
      >
        <Form.Control
          type="text"
          name="lastname"
          defaultValue={currentUser.lastname}
        />
      </FloatingLabel>
      <FloatingLabel controlId="floatingPassword" label="DNI" className="mb-3">
        <Form.Control type="number" name="dni" defaultValue={currentUser.dni} />
      </FloatingLabel>
      <FloatingLabel
        controlId="floatingPassword"
        label="Fecha de Nacimiento"
        className="mb-3"
      >
        <Form.Control
          type="date"
          name="dateOfBirth"
          defaultValue={currentUser.dateOfBirth}
        />
      </FloatingLabel>
      <Button variant="primary" type="submit">
        {id ? "Confirmar" : "Crear"}
      </Button>
    </form>
  );
}

export default FormUser;

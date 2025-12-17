import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import ModalShared from "../shared/modal/modal";
import FormUser from "../formUser/formUser";

function UserTable({ usersArr, setUsersArr }) {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>DNI</th>
          <th>Fecha de Nac.</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {usersArr.length == 0 ? (
          <span>No hay datos</span>
        ) : (
          usersArr.map((user) => (
            <tr>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.lastname}</td>
              <td>{user.dni}</td>
              <td>{user.dateOfBirth}</td>
              <td className="d-flex gap-2">
                <ModalShared
                  buttonMessage={<i className="bi bi-pencil-fill"></i>}
                  children={
                    <FormUser
                      usersList={usersArr}
                      setUsersList={setUsersArr}
                      id={user.id}
                    />
                  }
                />
                <Button variant="danger">
                  <i className="bi bi-trash3"></i>
                </Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
}

export default UserTable;

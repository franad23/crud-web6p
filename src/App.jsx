import { useState } from "react";
import FormUser from "./components/formUser/formUser";
import ModalShared from "./components/shared/modal/modal";
import UserTable from "./components/userTable/userTable";

function App() {
  const [usersList, setUsersList] = useState([]);
  return (
    <>
      <ModalShared
        buttonMessage={"Crear usuario"}
        children={
          <FormUser setUsersList={setUsersList} usersList={usersList} />
        }
      />
      <UserTable usersArr={usersList} setUsersArr={setUsersList} />
    </>
  );
}

export default App;

import AddNewUser from "../components/AddNewUser";
import UsersTable from "../components/UsersTable";
import { addNewUserFunc, deleteUser } from "../lib/action";
import { getUsers } from "../lib/data";

const UsersPage = async () => {
  const users = await getUsers();
  return (
    <div>
      <div className="flex items-center justify-between">
        <AddNewUser addNewUserFunc={addNewUserFunc} />
        <h4>Users : {users.length}</h4>
      </div>
      <UsersTable deleteFunc={deleteUser} users={users} />
    </div>
  );
};

export default UsersPage;

import { getUserById } from "@/app/lib/data";

const UserDetailsPage = async ({ params }) => {


  const { userId } = await params;
  const user = await getUserById(userId);

  return (
    <div className="mx-5">
      <h1>User Details</h1>
      <div className="card">
        <p className="card-title">Name: {user?.name}</p>
        <p>Email: {user?.email}</p>
              <p>Role: {user?.role}</p>
              <p>Age: {user?.age}</p>
                <p>Gender: {user?.gender}</p>
                <p>Phone: {user?.phone}</p>
                <p>Address: {user?.address}</p>
                <p>City: {user?.city}</p>
                <p>Country: {user?.country}</p>
      </div>
    </div>
  );
};

export default UserDetailsPage;

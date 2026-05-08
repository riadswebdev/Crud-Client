export const getUsers = async () => {
  try {
    const res = await fetch("http://localhost:5000/users");
    // if (!response.ok) {
    //     throw new Error('Failed to fetch users');
    // }
    return await res.json();
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};


export const getUserById = async (userId) => {
  try {
    const res = await fetch(`http://localhost:5000/users/${userId}`);
    if (!res.ok) {
      throw new Error('Failed to fetch user');
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
};

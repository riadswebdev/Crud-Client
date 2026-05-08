"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


export const deleteUser = async (userId) => {
  const res = await fetch(`http://localhost:5000/users/${userId}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error("Failed to delete user");
  } else {
    revalidatePath("/users");
  }
  return await res.json();
};

export const addNewUserFunc = async (formData) => {
  const formDataObj = Object.fromEntries(formData.entries());
  console.log("before create user", formDataObj);
  const res = await fetch("http://localhost:5000/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formDataObj),
  });
  console.log("after create user", res);
  if (res.ok) {
    revalidatePath("/users");
  }
  return await res.json();
};

export const updateUserFunc = async (formData, userId) => {
  const formDataObj = Object.fromEntries(formData.entries());
  console.log("before update user", formDataObj);
  const res = await fetch(`http://localhost:5000/users/${userId}`, {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(formDataObj),
  });
  console.log("after update user", res);
  if (res.ok) {
    revalidatePath("/users");
    redirect("/users");
  }
  return await res.json();
};

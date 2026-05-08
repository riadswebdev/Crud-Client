
import { updateUserFunc } from "@/app/lib/action";
import { getUserById } from "@/app/lib/data";
import { Button, Input, Label, TextField } from "@heroui/react";

const EditPaged = async ({ params }) => {
  const { userId } = await params;
  const user = await getUserById(userId);

  const handleSubmit = async(e) => {
    'use server'
    return await updateUserFunc(e, userId);
  };

  return (
    <div className="mx-5 ">
      <form action={handleSubmit} className="flex flex-col gap-4">
        <TextField
          className="w-full"
          name="name"
          type="text"
          defaultValue={user?.name}
        >
          <Label>Name</Label>
          <Input placeholder="Enter your name" />
        </TextField>
        <TextField
          className="w-full"
          name="email"
          type="email"
          defaultValue={user?.email}
        >
          <Label>Email</Label>
          <Input placeholder="Enter your email" />
        </TextField>
        <TextField
          className="w-full"
          name="role"
          type="text"
          defaultValue={user?.role}
        >
          <Label>Role</Label>
          <Input placeholder="Enter a role" />
        </TextField>
        <div className="flex items-center gap-5">
          <Button slot="close" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" slot="close">
            Add User
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EditPaged;

'use client'

import { TrashBin } from "@gravity-ui/icons";
import { AlertDialog, Button, Table } from "@heroui/react";
import Link from "next/link";
import React from "react";

const UsersTable = ({ users , deleteFunc }) => {

    const handleDeleteBtn = async (userId) => {
       await deleteFunc(userId)
    }
  return (
    <div>
      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="min-w-[600px]">
            <Table.Header>
              <Table.Column isRowHeader>Name</Table.Column>
              <Table.Column>Email</Table.Column>
              <Table.Column>Role</Table.Column>
              <Table.Column>Action</Table.Column>
            </Table.Header>
            <Table.Body>
              {users.map((user) => (
                <Table.Row key={user._id}>
                  <Table.Cell>{user.name}</Table.Cell>
                  <Table.Cell>{user.email}</Table.Cell>
                  <Table.Cell>{user.role}</Table.Cell>
                  <Table.Cell>
                    <Link href={`/users/${user._id}`}>
                      <Button variant="outline">Details</Button>
                    </Link>

                    <Link href={`/users/${user._id}/edit`}>
                      <Button variant="outline">Edit</Button>
                    </Link>
                    <AlertDialog>
                      <AlertDialog.Trigger className="">
                        
                       
                          <Button variant="danger" className="text-sm font-semibold">Delete</Button>
                          
                      
                      </AlertDialog.Trigger>
                      <AlertDialog.Backdrop>
                        <AlertDialog.Container>
                          <AlertDialog.Dialog className="sm:max-w-[400px]">
                            <AlertDialog.CloseTrigger />
                            <AlertDialog.Header>
                              <AlertDialog.Icon status="danger">
                                <TrashBin className="size-5" />
                              </AlertDialog.Icon>
                              <AlertDialog.Heading>
                                Delete this item permanently?
                              </AlertDialog.Heading>
                            </AlertDialog.Header>
                            <AlertDialog.Body>
                              <p>
                                Use <code>AlertDialog.Trigger</code> to create
                                custom trigger elements beyond standard buttons.
                                This example shows a card-style trigger with
                                icons and descriptive text.
                              </p>
                            </AlertDialog.Body>
                            <AlertDialog.Footer>
                              <Button slot="close" variant="tertiary">
                                Cancel
                              </Button>
                              <Button onClick={()=> handleDeleteBtn(user._id)} slot="close" variant="danger">
                                Delete Item
                              </Button>
                            </AlertDialog.Footer>
                          </AlertDialog.Dialog>
                        </AlertDialog.Container>
                      </AlertDialog.Backdrop>
                    </AlertDialog>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default UsersTable;

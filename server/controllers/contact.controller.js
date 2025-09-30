import {PrismaClient} from "@prisma/client";
const Prisma = new PrismaClient();

const createContact = async (req, res) => {
  const {name, email} = req.body;

  if (!name || !email) {
    return res.status(400).json({message: "Name and email are required"});
  }

  await Prisma.contacts.create({data: {name, email}});

  return res.status(201).json({
    success: true,
    message: "Contact created successfully",
  });
};

// get all contacts
const getContacts = async (req, res) => {
  const contacts = await Prisma.contacts.findMany();
  return res.status(200).json({success: true, data: contacts});
};

// delete contact by id
const deleteContact = async (req, res) => {
  const {id} = req.params;

  // check if id exists in request
  if (!id) {
    return res.status(400).json({success: false, message: "ID is required"});
  }

  // delete contact
  await Prisma.contacts.delete({
    where: {
      id: parseInt(id), // convert string to number if your id is Int
    },
  });

  return res
    .status(200)
    .json({success: true, message: "Contact deleted successfully"});
};

// update contact by id
const updateContact = async (req, res) => {
  const {id} = req.params;
  const {name, email} = req.body;
  const updatedContact = await Prisma.contacts.update({
    where: {id: parseInt(id)},
    data: {name, email},
  });
  return res.status(200).json({
    success: true,
    message: "Contact updated successfully",
    data: updatedContact,
  });
};

export {createContact, getContacts, deleteContact, updateContact};

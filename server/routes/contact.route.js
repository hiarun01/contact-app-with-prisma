import {Router} from "express";
import {
  createContact,
  getContacts,
  deleteContact,
  updateContact,
} from "../controllers/contact.controller.js";

const router = Router();

// create a contact
router.post("/create", createContact);
// get all contacts
router.get("/get-contacts", getContacts);
// delete contact by id
router.delete("/delete/:id", deleteContact);
// update contact by id
router.put("/update/:id", updateContact);

const contactRoutes = router;
export default contactRoutes;

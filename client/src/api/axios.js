import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// create a contact
export const createContact = async (name, email) => {
  return await api.post("/create", {name, email});
};

// delete a contact
export const deleteContact = async (id) => {
  return await api.delete(`/delete/${id}`);
};

// update a contact
export const updateContact = async (id, name, email) => {
  return await api.put(`/update/${id}`, {name, email});
};

// get all contacts

export const getContacts = async () => {
  return await api.get("/get-contacts");
};

export default api;

import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {getContacts, updateContact} from "../api/axios";

const EditContact = () => {
  const Navigate = useNavigate();
  const {id} = useParams();

  const [contact, setContact] = useState({name: "", email: ""});

  useEffect(() => {
    const fetchContact = async () => {
      const response = await getContacts();
      const foundContact = response.data.data.find(
        (c) => c.id === parseInt(id)
      );
      if (foundContact) {
        setContact(foundContact);
      }
    };

    fetchContact();
  }, [id]);

  const handleChange = (e) => {
    const {name, value} = e.target;
    setContact((prev) => ({...prev, [name]: value}));
  };

  const handleSubmit = async (e) => {
    const {name, email} = contact;
    e.preventDefault();
    await updateContact(id, name, email);
    alert("Contact updated successfully!");
    Navigate("/");
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col items-center mt-10">
      <h2 className="text-2xl font-bold mb-6">Add Contact</h2>
      <form onSubmit={handleSubmit} className="flex flex-col w-full max-w-md">
        <div className="flex flex-col gap-4 mb-4">
          <input
            className="border border-gray-300 p-2 rounded mb-4 w-full"
            type="text"
            name="name"
            value={contact.name}
            onChange={handleChange}
            placeholder="Name"
          />

          <input
            className="border border-gray-300 p-2 rounded mb-4 w-full"
            type="email"
            name="email"
            value={contact.email}
            onChange={handleChange}
            placeholder="Email"
          />
        </div>
        <button
          className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800"
          type="submit"
        >
          Update Contact
        </button>
      </form>
    </div>
  );
};

export default EditContact;

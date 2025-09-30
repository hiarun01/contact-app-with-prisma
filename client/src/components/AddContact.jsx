import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {createContact} from "../api/axios";

const AddContact = () => {
  const [form, setForm] = useState({name: "", email: ""});
  const Navigate = useNavigate();

  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) => ({...prev, [name]: value}));
  };

  const handleSubmit = async (e) => {
    const {name, email} = form;
    e.preventDefault();
    await createContact(name, email);
    alert("Contact added successfully!");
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
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
          />

          <input
            className="border border-gray-300 p-2 rounded mb-4 w-full"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
          />
        </div>
        <button
          className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800"
          type="submit"
        >
          Add Contact
        </button>
      </form>
    </div>
  );
};

export default AddContact;

import {useState, useEffect} from "react";
import {deleteContact, getContacts} from "../../api/axios";
import {Link, useNavigate} from "react-router-dom";
const Dashboard = () => {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  // delete contact function
  const handleDelete = async (id) => {
    await deleteContact(id);
    alert("Contact deleted successfully!");
    const response = await getContacts();
    setContacts(response.data.data);
  };
  // filter contacts based on search query
  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.email.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);
      const response = await getContacts();
      setContacts(response.data.data);
      setLoading(false);
    };

    fetchContacts();
  }, []);

  return (
    <div className="max-w-5xl flex flex-col justify-center mx-auto mt-10 p-5">
      <div className="flex flex-col justify-center">
        <div className="flex justify-center gap-5 mb-4">
          <input
            className="border border-gray-300 p-2 rounded mb-4"
            type="text"
            placeholder="search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Link to="/add">
            <button className="bg-black px-4 py-2 text-white font-medium rounded-md hover:bg-gray-800">
              Add
            </button>
          </Link>
        </div>
        {/* contact list */}
        <div className="flex flex-col justify-center items-center">
          <ul className="contact-list w-full">
            {loading ? (
              <li className="loading">Loading...</li>
            ) : (
              filteredContacts.map((contact) => (
                <li
                  key={contact.id}
                  className="border-1 rounded-2xl mb-2 pb-2  p-4 flex justify-between items-center"
                >
                  <div className="flex flex-col">
                    <span className="contact-name">{contact.name}</span>
                    <span className="contact-email">{contact.email}</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      className="bg-black text-white px-5 py-1 rounded-md hover:bg-gray-800 delete-button"
                      onClick={() => handleDelete(contact.id)}
                    >
                      Delete
                    </button>
                    <button
                      className="bg-black text-white px-5 py-1 rounded-md hover:bg-gray-800 edit-button"
                      onClick={() => navigate(`/update/${contact.id}`)}
                    >
                      Edit
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

const Signup = () => {
  return (
    <div className="max-w-5xl mx-auto flex flex-col items-center mt-10">
      <h2 className="text-2xl font-bold mb-6">Signup Page</h2>
      <form className="add-contact-form flex flex-col w-full max-w-md">
        <input
          className="border border-gray-300 p-2 rounded mb-4 w-full"
          type="text"
          name="username"
          placeholder="Enter Username..."
        />

        <input
          className="border border-gray-300 p-2 rounded mb-4 w-full"
          type="password"
          name="password"
          placeholder="Enter Password..."
        />

        <button
          className="bg-black px-4 py-3 text-white font-medium rounded-md hover:bg-gray-800"
          type="submit"
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default Signup;

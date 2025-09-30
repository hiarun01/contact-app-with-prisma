import {Link} from "react-router-dom";

const Header = () => {
  return (
    <header className="text-black p-4 flex justify-between px-5 items-center max-w-5xl mx-auto">
      <h1 className="text-lg font-bold">
        <Link to="/">ContactApp</Link>
      </h1>
      <nav>
        <Link to="/signup" className="mr-4 hover:underline">
          Signup
        </Link>
        <Link to="/login" className="hover:underline">
          Login
        </Link>
      </nav>
    </header>
  );
};

export default Header;

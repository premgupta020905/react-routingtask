import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-blue-950 text-white w-full">
        <div className="max-w-4xl py-5 flex mx-auto justify-between">
            <h2>&copy;2026 Nature</h2>
            <Link className="hover:bg-gray-500 px-2" to="/signup">Create Account</Link>            
        </div>
    </footer>
  )
}

export default Footer
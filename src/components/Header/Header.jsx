import { Link } from 'react-router-dom';
import logo from '../../assets/logor1.png';

function Header() {
  return (
    <header className="w-full sticky z-50 top-0">
        <div className="max-w-7xl flex justify-between bg-white  mx-auto rounded-full">
            <Link to="/"><img src={logo} alt="Logo" className="w-20" /></Link> 
            <nav className="flex gap-10 text-[22px] p-5">
                <Link to="/">Home</Link>
                <Link to="/dashboard">Dashboard</Link>
            </nav>
            <div className="flex gap-4 p-5">
                <Link className="bg-green-400 px-3 py-1" to="/login">Login</Link>
                <Link className="bg-green-400 px-3 py-1" to="/signup">Signup</Link>
            </div>
        </div>
    </header>
  )
}

export default Header
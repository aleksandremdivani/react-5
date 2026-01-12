import { Link } from "react-router-dom"

const Header = () => {
    return (
        <header className="flex justify-between p-4 bg-gray-100">
           <Link to="/">
           MyApp
           </Link>
           <nav>
            <ul className="flex gap-[20px]">
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/profile">Profile</Link>
                </li>
                <li>
                    <Link to="settings">Settings</Link>
                </li>
            </ul>
           </nav>
        </header>
    )
}

export default Header;
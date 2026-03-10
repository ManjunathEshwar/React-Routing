import { Link } from "react-router-dom"
import '../assets/style.css';
export default function NavBar() {
    return (
        <nav className="navBar">
            <Link to = {"/home"} className="nav-links">Home</Link>
            <Link to = {"/about"} className="nav-links">about</Link>
            <Link to = {"/contact"} className="nav-links">contact</Link>
        </nav>
    )
}
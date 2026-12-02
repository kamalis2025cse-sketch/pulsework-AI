
import { Link } from "react-router-dom";

function Header() {
    return (
        <>
            <header>
                <ul>
                    <Link to="/home"><li>Home</li></Link>
                    <Link to="/product"><li>Products</li></Link>
                    <Link to="/recipies"><li>Recipes</li></Link>
                    <Link to="/gallery"><li>Gallery</li></Link>
                    <Link to="/register"><li>Register</li></Link>
                    <Link to="/login"><li>Login</li></Link>
                    <Link to="/users"><li>Users</li></Link>
                </ul>
            </header>
        </>
    )
}

export default Header;

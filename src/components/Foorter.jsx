import {Link} from "react-router-dom";


function Footer(){
    return
        <header className="navbar">
      <div className="logo">Barber Shop</div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
}


export default Footer;
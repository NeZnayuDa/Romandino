import { Link } from 'react-router-dom'
import ss from './bag 2.png'
import './Navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to='/' className="logo">FURNITURE</Link>
      </div>

      <ul className="navbar-right">
        <li><Link to='/'>Home</Link></li>
        <li><Link to='/aboutus'>About Us</Link></li>
        <li><Link to='/products'>Products</Link></li>
        <li><img className='qqw1' src={ss} alt="" /></li>
        <li><Link to='/contacts' className="contact-btn">Contact Us</Link></li>
      </ul>
    </nav>
  )
}

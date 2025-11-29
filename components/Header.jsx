import Link from 'next/link'
import React from 'react'


const Header = () => {
    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-light fixed-top">
                <div className="container">
                    <a className="navbar-brand" href="index.html">Dubai Real Estate</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link className="nav-link" href="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/properties">Properties</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/property_details">Property Details</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" href="/about">About Us</Link>
                            </li>
                            {/* <li className="nav-item">
                                <a className="nav-link" href="contact.html">Contact</a>
                            </li> */}
                        </ul>
                        <div className="utility-icon ms-3">
                            <i className="fas fa-user-circle" />
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header
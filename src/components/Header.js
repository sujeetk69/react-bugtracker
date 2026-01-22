import logo from '../logo.svg';
import '../header.css';
import React from 'react';
import User from "./User";

const Header = () => {
    return (
        <header className="app-header">
            <div className="left-section">
                <img src={logo} alt="Logo" className="logo"/>
                <span className="app-name">Bug Tracker</span>
            </div>
            <User></User>
        </header>
    )
};

export default Header;
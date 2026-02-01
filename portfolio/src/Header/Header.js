import React, { Component } from 'react'
import {NavLink} from 'react-router-dom';
import './Header.css';
import logo from '../assets/logo.jpg';
export default class Header extends Component {
  render() {
    return (
        <header>
            <div className='logo'>
                <img src={logo} alt='logo'/>
            </div>
            <nav>
                <ul>
                    <li><NavLink to="/">Home</NavLink> </li>
                    <li><NavLink to="/AboutMe">About Me</NavLink></li>
                    <li><NavLink to="/Projects">Projects</NavLink></li>
                    <li><NavLink to="/Services">Services</NavLink></li>
                    <li><NavLink to="/Contact">Contact</NavLink></li>
                </ul>
            </nav>
        </header>
    )
  }
}

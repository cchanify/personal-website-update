import React, { Component } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router';
import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink } from 'reactstrap';

import Projects from './components/Projects';
import Links from './components/Links';
import Home from './components/Home';
import Crypto from './components/Crypto';
// import Thoughts from './components/Thoughts';
//import Books from './components/Books';
//import Footer from './components/Footer';

class App extends Component {
  render() {
    return (
      <Router>
        <div>
          <Navbar color="light" light expand="md">
            <NavbarBrand href="/">Connor Hanify</NavbarBrand>
              <Nav className="ms-auto" navbar>
              
                {/* <NavItem>
                  <NavLink href="/about">About</NavLink>
                </NavItem> */}

                <NavItem>
                  <NavLink href="/projects">Projects</NavLink>
                </NavItem>
                <NavItem>
                  <NavLink href="/links">Links</NavLink>
                </NavItem>

                <NavItem>
                  <NavLink href="/crypto">Crypto</NavLink>
                </NavItem>

                {/* <NavItem>
                  <NavLink href="/Books">Books</NavLink>
                </NavItem> */}
                {/* <NavItem>
                  <NavLink href="/Thoughts">Thoughts</NavLink>
                </NavItem> */}

              </Nav>
          </Navbar>

          <Routes>
            <Route path="/" element={<Home />} />
          {/* <Route path="/about" component={Home}/> */}
          <Route path="/projects" element={<Projects />} />
          <Route path="/links" element={<Links />} />
          <Route path="/crypto" element={<Crypto />} />
          {/* <Route path="/books" component={Books}/> */}
          {/* <Route path="/Thoughts" component={Thoughts}/> */}
          </Routes>
        </div>
      </Router>
    );
  }
}


export default App;

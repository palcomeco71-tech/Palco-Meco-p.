import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { FaPiggyBank } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Css/Navigation.css";

const Navigation = () => {
  const navigate = useNavigate();

  return (
    <Navbar collapseOnSelect expand="lg" className="custom-navbar">
      <Container>
        <Navbar.Brand onClick={() => navigate("/")}>
          <FaPiggyBank style={{ marginRight: "8px" }} />
          ConferenceHub
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate("/")}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate("/attendees")}>Attendees</Nav.Link>
            <Nav.Link onClick={() => navigate("/conferences")}>Conferences</Nav.Link>
            <Nav.Link onClick={() => navigate("/sessions")}>Sessions</Nav.Link>
            <NavDropdown title="Manage" id="collapsible-nav-dropdown">
              <NavDropdown.Item onClick={() => navigate("/registrations")}>
                Registrations
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/payments")}>
                Payments
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/records")}>
                Attendance Records
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/healthrecord")}>
                Health Records
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/feeds")}>
                Feeds Inventory
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/cost")}>
                Cost Tracking
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate("/staff")}>
                Staff Management
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link onClick={() => navigate("/about")}>About</Nav.Link>
            <Nav.Link eventKey={2} href="#logout">
              Log Out
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;

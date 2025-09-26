import { Link } from "react-router-dom";
import { Navbar, Nav } from "react-bootstrap";

const Navigation = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Navbar.Brand href="/">Disaster Management</Navbar.Brand>
      <Nav className="ml-auto">
        <Nav.Link as={Link} to="/">Dashboard</Nav.Link>
        <Nav.Link as={Link} to="/report">Report Disaster</Nav.Link>
        <Nav.Link as={Link} to="/assign-emergency">Assign Emergency</Nav.Link>
      </Nav>
    </Navbar>
  );
};

export default Navigation;

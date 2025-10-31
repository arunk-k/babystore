import { Container, Navbar, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <Navbar style={{ backgroundColor: "#071f26" }} expand="lg" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            alt=""
            src="https://cdn-icons-png.flaticon.com/512/1903/1903416.png"
            width="30"
            height="30"
            className="d-inline-block align-top"
          />{" "}
          <span className="text-light fw-bold">Baby Care Store</span>
        </Navbar.Brand>

        <Navbar.Toggle className="custom-toggler" aria-controls="basic-navbar" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="align-items-center my-2">
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;

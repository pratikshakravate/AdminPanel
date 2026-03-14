import { useState } from "react";
import api from "../services/Api";
import { useNavigate } from "react-router-dom";
import { Form, Button, Card, Container, Row, Col, Alert } from "react-bootstrap";
import { FaFacebookF, FaGithub, FaGoogle } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      setError("Invalid Email or Password");
    }
  };

  return (
    <div
      style={{
        backgroundImage: "url('https://plus.unsplash.com/premium_photo-1668708034057-4321fe84fa40?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh"

      }}
    >
      <Container className="d-flex vh-100 justify-content-center align-items-center">
        <Row className="w-75">
          <Col md={{ span: 6, offset: 3 }}>
            <Card className="shadow-lg p-4 rounded">
              <div style={{ marginTop: "-50px" }} className="d-flex justify-content-center">
                <Card className="px-4 py-2 bg-primary text-white shadow border-0 text-center" style={{ width: "500px" }}>
                  <Card.Body className="px-4">
                    <h6 className="mb-3 fw-semibold text-white fs-5">Sign in</h6>

                    <div className="d-flex justify-content-center gap-3">
                      <Button variant="outline-light" className="rounded-circle">
                        <FaFacebookF color="white" />
                      </Button>

                      <Button variant="outline-light" className="rounded-circle">
                        <FaGithub color="white" />
                      </Button>

                      <Button variant="outline-light" className="rounded-circle">
                        <FaGoogle color="white" />
                      </Button>
                    </div>

                  </Card.Body>
                </Card>
              </div>
              <Card.Body>
                {/* <Card.Title className="text-center mb-3">Sign In</Card.Title>
                <Card.Text className="text-center text-muted mb-4">
                  Welcome back! Please login to your account.
                </Card.Text> */}

                {/* Social Login Buttons */}


                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={handleLogin}>
                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="admin@example.com"
                      value={email}
                      required
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      required
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Check
                    type="switch"
                    id="rememberMe"
                    label="Remember me"
                    className="mb-3"
                  />

                  <Button variant="primary" type="submit" className="w-100">
                    SIGN IN
                  </Button>
                </Form>

                <div className="text-center mt-3">
                  <small>Don't have an account? <a href="/signup">Sign up</a></small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <footer className="text-center text-light py-3">
        © 2026, made with ♥.
      </footer>
    </div>
  );
};

export default Login;

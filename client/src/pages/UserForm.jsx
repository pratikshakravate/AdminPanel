import React, { useState } from "react";
import { Row, Col, Container, Card, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const UserForm = ({ onSubmit }) => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    } else {
      console.log("Form Submitted:", formData);
      alert("Form Submitted! Check console.");
    }
    setFormData({
      name: "",
      email: "",
      age: "",
      password: "",
      role: "user",
    });
  };

  return (
    <Container fluid>
      <Row className="mb-4 mt-4">
        <Col className="col-12 d-flex justify-content-end mb-3 align-items-center">
          <Button
            variant="light"
            size="md"
            onClick={() => navigate("/usertable")}
            className="fw-semibold bg-primary text-white shadow border-0 fs-6"
          >
            User Details
          </Button>
        </Col>

        <Col md={12} lg={12}>
          <Card className="shadow-sm mt-3">

            {/* Header */}
            <div className="px-3" style={{ marginTop: "-20px" }}>
              <Card className="bg-primary text-white shadow border-0">
                <Card.Body className="py-3 px-3 d-flex justify-content-between align-items-center">

                  <h6 className="mb-0 fw-semibold">User List</h6>
                </Card.Body>
              </Card>
            </div>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                {/* Name & Email */}
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group controlId="name">
                      <Form.Label>Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="email">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                {/* Age & Role */}
                <Row className="mb-3">
                  <Col md={6}>
                    <Form.Group controlId="age">
                      <Form.Label>Age</Form.Label>
                      <Form.Control
                        type="number"
                        placeholder="Enter age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                        min={1}
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="role">
                      <Form.Label>Role</Form.Label>
                      <Form.Select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                {/* Password */}
                <Row className="mb-4">
                  <Col md={12}>
                    <Form.Group controlId="password">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="Enter password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                {/* Submit Button Centered */}
                <div className="d-flex justify-content-center">
                  <Button type="submit" variant="primary" className="px-4">
                    Add User
                  </Button>
                </div>

              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default UserForm;
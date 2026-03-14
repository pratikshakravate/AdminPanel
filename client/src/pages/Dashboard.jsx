import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Bar } from "react-chartjs-2";
import { FaUsers } from "react-icons/fa";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

// import UserTable from "./UserTable";
// import UserForm from "./UserForm";
import api from "../services/Api";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard = () => {
  const [users, setUsers] = useState([]);

  // Dummy card data
  const customers = users.length;
  const orders = 5359;
  const monthlyTargetPercent = 75.55;

  // Chart data
  const data = {
    labels: [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ],
    datasets: [
      {
        label: "Monthly Sales",
        data: [150, 380, 190, 290, 170, 190, 280, 100, 200, 380, 270, 90],
        backgroundColor: "#4f46e5",
      },
    ],
  };

  // ✅ Fetch Users from Backend
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setUsers(res.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  // ✅ Delete User
  const deleteUser = async (id) => {
    try {
      await api.delete(`/users/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setUsers(users.filter((user) => user._id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // ✅ Form Submit (Optional - Add API POST here)
  const handleFormSubmit = async (formData) => {
    try {
      const res = await api.post("/users", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setUsers([...users, res.data]);
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  return (
    <Container fluid className="p-4 bg-light min-vh-100">

      {/* ================== CARDS ================== */}
      <Row className="mb-4">
        
          <Col md={3}>
            <Card className="p-4 mb-2 shadow-sm border-0">
              {/* Top Section */}
              <div className="d-flex align-items-center justify-content-between">
                {/* Small Icon Card (Left) */}
                <Card
                  className="d-flex align-items-center justify-content-center shadow-sm border-0"
                  style={{
                    width: "50px",
                    height: "50px",
                    marginLeft: "-10px",
                    marginTop: "-80px",
                    backgroundColor: "#0d6efd",
                    borderRadius: "12px"
                  }}
                >
                  <FaUsers size={24} color="white" />
                </Card>
                {/* Right Content */}
                <div className="text-end">
                  <small className="text-muted">Total Users</small>
                  <h4 className="mb-0 fw-bold">{customers}</h4>
                </div>
              </div>
              {/* Line */}
              {/* <hr className="my-3" /> */}
              {/* View More */}
              {/* <div className="text-end">
              <span
                style={{ cursor: "pointer", fontSize: "14px", color: "#0d6efd" }}
              >
                View More →
              </span>
            </div> */}
            </Card>
          </Col>

          <Col md={3}>
            <Card className="p-4 mb-2 shadow-sm border-0">
              {/* Top Section */}
              <div className="d-flex align-items-center justify-content-between">
                {/* Small Icon Card (Left) */}
                <Card
                  className="d-flex align-items-center justify-content-center shadow-sm border-0"
                  style={{
                    width: "50px",
                    height: "50px",
                    marginLeft: "-10px",
                    marginTop: "-80px",
                    backgroundColor: "#0d6efd",
                    borderRadius: "12px"
                  }}
                >
                  <FaUsers size={24} color="white" />
                </Card>
                {/* Right Content */}
                <div className="text-end">
                  <small className="text-muted">Total Users</small>
                  <h4 className="mb-0 fw-bold">{customers}</h4>
                </div>
              </div>
              {/* Line */}
              {/* <hr className="my-3" /> */}
              {/* View More */}
              {/* <div className="text-end">
              <span
                style={{ cursor: "pointer", fontSize: "14px", color: "#0d6efd" }}
              >
                View More →
              </span>
            </div> */}
            </Card>
          </Col>
        
          <Col md={3}>
            <Card className="p-4 mb-2 shadow-sm border-0">
              {/* Top Section */}
              <div className="d-flex align-items-center justify-content-between">
                {/* Small Icon Card (Left) */}
                <Card
                  className="d-flex align-items-center justify-content-center shadow-sm border-0"
                  style={{
                    width: "50px",
                    height: "50px",
                    marginLeft: "-10px",
                    marginTop: "-80px",
                    backgroundColor: "#0d6efd",
                    borderRadius: "12px"
                  }}
                >
                  <FaUsers size={24} color="white" />
                </Card>
                {/* Right Content */}
                <div className="text-end">
                  <small className="text-muted">Total Users</small>
                  <h4 className="mb-0 fw-bold">{customers}</h4>
                </div>
              </div>
              {/* Line */}
              {/* <hr className="my-3" /> */}
              {/* View More */}
              {/* <div className="text-end">
              <span
                style={{ cursor: "pointer", fontSize: "14px", color: "#0d6efd" }}
              >
                View More →
              </span>
            </div> */}
            </Card>
          </Col>

          <Col md={3}>
            <Card className="p-4 mb-2 shadow-sm border-0">
              {/* Top Section */}
              <div className="d-flex align-items-center justify-content-between">
                {/* Small Icon Card (Left) */}
                <Card
                  className=" d-flex align-items-center justify-content-center shadow-sm border-0"
                  style={{
                    width: "50px",
                    height: "50px",
                    marginLeft: "-10px",
                    marginTop: "-80px",
                    backgroundColor: "#0d6efd",
                    borderRadius: "12px"
                  }}
                >
                  <FaUsers size={24} color="white" />
                </Card>
                {/* Right Content */}
                <div className="text-end">
                  <small className="text-muted">Total Users</small>
                  <h4 className="mb-0 fw-bold">{customers}</h4>
                </div>
              </div>
              {/* Line */}
              {/* <hr className="my-3" /> */}
              {/* View More */}
              {/* <div className="text-end">
              <span
                style={{ cursor: "pointer", fontSize: "14px", color: "#0d6efd" }}
              >
                View More →
              </span>
            </div> */}
            </Card>
          </Col>

      </Row>
      {/* https://themewagon.github.io/skydash/assets/images/dashboard/people.svg */}
      {/* ================== CHART ================== */}

      <Row className="mb-4">
        <Col md={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <Bar
                data={data}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                }}
              />
            </Card.Body>
          </Card>
        </Col>
         <Col md={6}>
          <Card className="shadow-sm">
            <Card.Body>
              <Bar
                data={data}
                options={{
                  responsive: true,
                  plugins: { legend: { display: false } },
                }}
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
  );
};

export default Dashboard;



{/* <header>
  <nav class="navbar navbar-default" role="navigation">
    <div class="container">

      <div class="navbar-header">
        <button type="button" class="navbar-toggle" data-toggle="collapse" data-target="#bs-example-navbar-collapse-1">
          <span class="sr-only">Toggle navigation</span>
          <span class="icon-bar"></span>
          <span class="icon-bar"></span>
          <span class="icon-bar"></span>
        </button>
        <a class="navbar-brand" href="#"><img src="http://placehold.it/100x60/e67e22/fff" alt="Brand" /></a>
      </div>

      <div class="collapse navbar-collapse" id="bs-example-navbar-collapse-1">
        <ul class="nav navbar-nav navbar-right">
          <li><a href="#">Link</a></li>
          <li><a href="#">Link</a></li>
          <li><a href="#">Link</a></li>
          <li><a href="#">Link</a></li>
        </ul>
      </div>
    </div>
  </nav>
</header>

<section class="main">
  <div class="container grid-custom">
    <div class="row">
      <div class="col-sm-6">
        <img src="http://placehold.it/600x400/2ecc71/fff" alt="" class="img-responsive center-block">
      </div>
      <div class="row col-sm-6">
        <div class="col-xs-6"><img src="http://placehold.it/300x205/3498db/fff" alt="" class="img-responsive"></div>
        <div class="col-xs-6"><img src="http://placehold.it/300x205/e74c3c/fff" alt="" class="img-responsive"></div>
        <div class="col-xs-6"><img src="http://placehold.it/300x205/f1c40f/fff" alt="" class="img-responsive"></div>
        <div class="col-xs-6"><img src="http://placehold.it/300x205/9b59b6/fff" alt="" class="img-responsive"></div>
      </div>
    </div>
    <div class="row">
      <div class="row col-sm-6">
        <div class="col-xs-6"><img src="http://placehold.it/300x205/3498db/fff" alt="" class="img-responsive"></div>
        <div class="col-xs-6"><img src="http://placehold.it/300x205/e74c3c/fff" alt="" class="img-responsive"></div>
        <div class="col-xs-6"><img src="http://placehold.it/300x205/f1c40f/fff" alt="" class="img-responsive"></div>
        <div class="col-xs-6"><img src="http://placehold.it/300x205/9b59b6/fff" alt="" class="img-responsive"></div>
      </div>
      <div class="col-sm-6">
        <img src="http://placehold.it/600x400/2ecc71/fff" alt="" class="img-responsive center-block">
      </div>
    </div>
  </div>

  <div class="footer-push"></div>
</section>

<footer>
  <div class="container">

    <div class="col-sm-8 hidden-xs">
      <div class="center-block">
        <a href="#"><img src="http://placehold.it/100x60/e67e22/fff" alt=""/></a>
        <a href="#"><img src="http://placehold.it/100x60/e67e22/fff" alt=""/></a>
        <a href="#"><img src="http://placehold.it/60x60/e67e22/fff" alt=""/></a>
        <a href="#"><img src="http://placehold.it/30x60/e67e22/fff" alt=""/></a>
        <a href="#"><img src="http://placehold.it/100x60/e67e22/fff" alt=""/></a>
      </div>
    </div>

    <div class="col-xs-12 col-sm-4">
      <div class="social-icons pull-right">
        <a href="#"><i class="glyphicon glyphicon-ok-sign"></i></a>
        <a href="#"><i class="glyphicon glyphicon-question-sign"></i></a>
        <a href="#"><i class="glyphicon glyphicon-info-sign"></i></a>
      </div>
    </div>

  </div>
</footer> */}

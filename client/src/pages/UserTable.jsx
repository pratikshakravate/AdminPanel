import React, { useState, useMemo } from "react";
import { Row, Col, Container, Card, Form, Button } from "react-bootstrap";
import DataTable from "react-data-table-component";
import { CSVLink } from "react-csv";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { FileEarmarkText, FileEarmarkPdf, Printer, Trash, Pencil } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

const UserTable = () => {
  const [filterText, setFilterText] = useState("");
  const navigate = useNavigate();

  // Dummy Data
  const users = [
    { id: 1, name: "Anna", email: "anna@example.com", age: 25, role: "user" },
    { id: 2, name: "John", email: "john@example.com", age: 32, role: "admin" },
    { id: 3, name: "Sophia", email: "sophia@example.com", age: 28, role: "user" },
    { id: 4, name: "Michael", email: "michael@example.com", age: 35, role: "user" },
    { id: 5, name: "Emma", email: "emma@example.com", age: 22, role: "admin" },
  ];

  // Columns
  const columns = [
    { name: "ID", selector: row => row.id, sortable: true, width: "60px" },
    { name: "Name", selector: row => row.name, sortable: true },
    { name: "Email", selector: row => row.email, sortable: true },
    { name: "Age", selector: row => row.age, sortable: true },
    { name: "Role", selector: row => row.role, sortable: true },
    {
      name: "Actions",
      cell: row => (
        <div className="d-flex gap-2">
          <Button variant="danger" size="sm" onClick={() => handleDelete(row.id)}>
            <Trash />
          </Button>
          <Button variant="success" size="sm" onClick={() => handleEdit(row.id)}>
            <Pencil />
          </Button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleDelete = (id) => {
    alert(`Delete user with id ${id}`);
  };

  // Filter
  const filteredItems = useMemo(() => {
    return users.filter(
      user =>
        user.name.toLowerCase().includes(filterText.toLowerCase()) ||
        user.email.toLowerCase().includes(filterText.toLowerCase())
    );
  }, [users, filterText]);

  // Export PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    const tableColumn = ["ID", "Name", "Email", "Age", "Role"];
    const tableRows = [];

    filteredItems.forEach(user => {
      tableRows.push([user.id, user.name, user.email, user.age, user.role]);
    });

    doc.text("User List", 14, 15);
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });

    doc.save("user_list.pdf");
  };

  // Print
  const printTable = () => {
    const printContent = document.getElementById("printableTable");
    const WinPrint = window.open("", "", "width=900,height=650");
    WinPrint.document.write(printContent.innerHTML);
    WinPrint.document.close();
    WinPrint.focus();
    WinPrint.print();
    WinPrint.close();
  };

  return (
    <Container fluid>
      <Row className="mb-4 mt-4">
        <Col className="col-12 d-flex justify-content-end mb-3 align-items-center">
          <Button
            variant="light"
            size="md"
            onClick={() => navigate("/userform")}
            className="fw-semibold bg-primary text-white shadow border-0 fs-6"
          >
            Add User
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

              {/* Search & Export */}
              <div className="d-flex justify-content-end mb-3 align-items-center">
                <Form.Control
                  type="text"
                  placeholder="Search by name or email"
                  value={filterText}
                  onChange={e => setFilterText(e.target.value)}
                  style={{ maxWidth: "250px", marginRight: "10px" }}
                />

                <CSVLink
                  data={filteredItems}
                  filename={"user_list.csv"}
                  className="btn btn-success me-2"
                >
                  <FileEarmarkText />
                </CSVLink>

                <Button
                  variant="warning"
                  className="me-2"
                  onClick={exportPDF}
                >
                  <FileEarmarkPdf />
                </Button>

                <Button variant="info" onClick={printTable}>
                  <Printer />
                </Button>
              </div>

              {/* DataTable */}
              <div id="printableTable">
                <DataTable
                  columns={columns}
                  data={filteredItems}
                  pagination
                  highlightOnHover
                  pointerOnHover
                  responsive
                  striped
                />
              </div>

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default UserTable;
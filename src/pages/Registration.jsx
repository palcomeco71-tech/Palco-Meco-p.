import React, { useEffect, useState } from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import BreadcrumbItem from "react-bootstrap/esm/BreadcrumbItem";
import { Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import RegistrationTable from "../Components/Table/RegistrationTable";
import RegistrationModal from "../Components/Modal/RegistrationModal";

const Registration = () => {
  const [registrationData, setRegistrationData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedRegistration, setSelectedRegistration] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3005/api/registrations")
      .then((response) => {
        setRegistrationData(response.data);
      })
      .catch(() => {
        setRegistrationData([
          {
            id: 1,
            attendee: "Juan Dela Cruz",
            conference: "Tech Summit 2025",
            registration_date: "2025-10-01",
            status: "Confirmed",
          },
          {
            id: 2,
            attendee: "Maria Santos",
            conference: "Startup Expo",
            registration_date: "2025-10-03",
            status: "Pending",
          },
        ]);
      });
  }, []);

  const handleUpdate = (id, updatedData) => {
    setRegistrationData((prev) =>
      prev.map((reg) => (reg.id === id ? { ...reg, ...updatedData } : reg))
    );
  };

  const handleEdit = (reg) => {
    setSelectedRegistration(reg);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this registration?")) {
      try {
        await axios.delete(`http://localhost:3005/api/registrations/${id}`);
        setRegistrationData((prev) => prev.filter((item) => item.id !== id));
      } catch (error) {
        console.error("Error deleting registration:", error);
        setRegistrationData((prev) => prev.filter((item) => item.id !== id));
      }
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedRegistration(null);
  };

  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <BreadcrumbItem href="#">Home</BreadcrumbItem>
        <BreadcrumbItem>Conference Registration Sites</BreadcrumbItem>
      </Breadcrumb>

      <div className="mb-3 center">
        <h3>List of Registrations</h3>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 10 }}>
          <div className="mb-3 center">
            <Button variant="success" onClick={() => setShowModal(true)}>
              Add Registration
            </Button>
          </div>
        </Col>
      </Row>

      <RegistrationTable
        registrationData={registrationData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <RegistrationModal
        showModal={showModal}
        handleModalClose={handleModalClose}
        registration={selectedRegistration}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default Registration;

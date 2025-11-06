import React, { useEffect, useState } from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import BreadcrumbItem from "react-bootstrap/esm/BreadcrumbItem";
import { Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import SessionTable from "../Components/Table/SessionTable";
import SessionModal from "../Components/Modal/SessionModal";

const Session = () => {
  const [sessionData, setSessionData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3005/api/sessions")
      .then((response) => {
        setSessionData(response.data);
      })
      .catch(() => {
        setSessionData([
          {
            id: 1,
            title: "AI in Agriculture",
            speaker: "Dr. Ana Reyes",
            time: "10:00 AM",
            conference: "Tech Summit 2025",
          },
          {
            id: 2,
            title: "Pitching 101",
            speaker: "Mark Tan",
            time: "2:00 PM",
            conference: "Startup Expo",
          },
        ]);
      });
  }, []);

  const handleUpdate = (id, updatedData) => {
    setSessionData((prev) =>
      prev.map((session) => (session.id === id ? { ...session, ...updatedData } : session))
    );
  };

  const handleEdit = (session) => {
    setSelectedSession(session);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this session?")) {
      try {
        await axios.delete(`http://localhost:3005/api/sessions/${id}`);
        setSessionData((prev) => prev.filter((item) => item.id !== id));
      } catch (error) {
        console.error("Error deleting session:", error);
        setSessionData((prev) => prev.filter((item) => item.id !== id));
      }
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedSession(null);
  };

  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <BreadcrumbItem href="#">Home</BreadcrumbItem>
        <BreadcrumbItem>Conference Registration Sites</BreadcrumbItem>
      </Breadcrumb>

      <div className="mb-3 center">
        <h3>List of Conference Sessions</h3>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 10 }}>
          <div className="mb-3 center">
            <Button variant="success" onClick={() => setShowModal(true)}>
              Add Session
            </Button>
          </div>
        </Col>
      </Row>

      <SessionTable
        sessionData={sessionData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <SessionModal
        showModal={showModal}
        handleModalClose={handleModalClose}
        session={selectedSession}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default Session;

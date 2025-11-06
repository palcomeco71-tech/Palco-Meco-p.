import React, { useEffect, useState } from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import BreadcrumbItem from "react-bootstrap/esm/BreadcrumbItem";
import { Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import ConferenceTable from "../Components/Table/ConferenceTable";
import ConferenceModal from "../Components/Modal/ConferenceModal";

const Conference = () => {
  const [conferenceData, setConferenceData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedConference, setSelectedConference] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3005/api/conferences")
      .then((response) => {
        setConferenceData(response.data);
      })
      .catch(() => {
        setConferenceData([
          {
            id: 1,
            title: "Tech Summit 2025",
            start_date: "2025-11-10",
            end_date: "2025-11-12",
            location: "Manila Convention Center",
          },
          {
            id: 2,
            title: "Startup Expo",
            start_date: "2025-12-05",
            end_date: "2025-12-06",
            location: "Cebu IT Park",
          },
        ]);
      });
  }, []);

  const handleUpdate = (id, updatedData) => {
    setConferenceData((prev) =>
      prev.map((conf) => (conf.id === id ? { ...conf, ...updatedData } : conf))
    );
  };

  const handleEdit = (conf) => {
    setSelectedConference(conf);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this conference?")) {
      try {
        await axios.delete(`http://localhost:3005/api/conferences/${id}`);
        setConferenceData((prev) => prev.filter((item) => item.id !== id));
      } catch (error) {
        console.error("Error deleting conference:", error);
        setConferenceData((prev) => prev.filter((item) => item.id !== id));
      }
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedConference(null);
  };

  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <BreadcrumbItem href="#">Home</BreadcrumbItem>
        <BreadcrumbItem>Conference Registration Sites</BreadcrumbItem>
      </Breadcrumb>

      <div className="mb-3 center">
        <h3>List of Conference Registration Sites</h3>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 10 }}>
          <div className="mb-3 center">
            <Button variant="success" onClick={() => setShowModal(true)}>
              Add Conference
            </Button>
          </div>
        </Col>
      </Row>

      <ConferenceTable
        conferenceData={conferenceData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ConferenceModal
        showModal={showModal}
        handleModalClose={handleModalClose}
        conference={selectedConference}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default Conference;

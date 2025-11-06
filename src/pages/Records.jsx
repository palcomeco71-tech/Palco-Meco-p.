import React, { useEffect, useState } from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import BreadcrumbItem from "react-bootstrap/esm/BreadcrumbItem";
import { Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import RecordsTable from "../Components/Table/RecordsTable";
import RecordsModal from "../Components/Modal/RecordsModal";

const Records = () => {
  const [recordsData, setRecordsData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3005/api/records")
      .then((response) => {
        setRecordsData(response.data);
      })
      .catch(() => {
        setRecordsData([
          {
            id: 1,
            attendee: "Juan Dela Cruz",
            conference: "Tech Summit 2025",
            session: "AI in Agriculture",
            status: "Present",
          },
          {
            id: 2,
            attendee: "Maria Santos",
            conference: "Startup Expo",
            session: "Pitching 101",
            status: "Absent",
          },
        ]);
      });
  }, []);

  const handleUpdate = (id, updatedData) => {
    setRecordsData((prev) =>
      prev.map((record) =>
        record.id === id ? { ...record, ...updatedData } : record
      )
    );
  };

  const handleEdit = (record) => {
    setSelectedRecord(record);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this attendance record?")) {
      try {
        await axios.delete(`http://localhost:3005/api/records/${id}`);
        setRecordsData((prev) => prev.filter((item) => item.id !== id));
      } catch (error) {
        console.error("Error deleting record:", error);
        setRecordsData((prev) => prev.filter((item) => item.id !== id));
      }
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedRecord(null);
  };

  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <BreadcrumbItem href="#">Home</BreadcrumbItem>
        <BreadcrumbItem>Conference Registration Sites</BreadcrumbItem>
      </Breadcrumb>

      <div className="mb-3 center">
        <h3>List of Attendance Records</h3>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 10 }}>
          <div className="mb-3 center">
            <Button variant="success" onClick={() => setShowModal(true)}>
              Add Record
            </Button>
          </div>
        </Col>
      </Row>

      <RecordsTable
        recordsData={recordsData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <RecordsModal
        showModal={showModal}
        handleModalClose={handleModalClose}
        record={selectedRecord}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default Records;

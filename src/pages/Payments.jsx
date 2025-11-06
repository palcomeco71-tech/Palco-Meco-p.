import React, { useEffect, useState } from "react";
import Breadcrumb from "react-bootstrap/Breadcrumb";
import BreadcrumbItem from "react-bootstrap/esm/BreadcrumbItem";
import { Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import PaymentTable from "../Components/Table/PaymentTable";
import PaymentModal from "../Components/Modal/PaymentModal";

const Payment = () => {
  const [paymentData, setPaymentData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3005/api/payments")
      .then((response) => {
        setPaymentData(response.data);
      })
      .catch(() => {
        setPaymentData([
          {
            id: 1,
            registration_id: 101,
            amount: "₱1,000",
            method: "Credit Card",
            date: "2025-10-01",
          },
          {
            id: 2,
            registration_id: 102,
            amount: "₱800",
            method: "GCash",
            date: "2025-10-03",
          },
          {
            id: 3,
            registration_id: 103,
            amount: "₱1,200",
            method: "Bank Transfer",
            date: "2025-10-05",
          },
        ]);
      });
  }, []);

  const handleUpdate = (id, updatedData) => {
    setPaymentData((prev) =>
      prev.map((payment) => (payment.id === id ? { ...payment, ...updatedData } : payment))
    );
  };

  const handleEdit = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this payment?")) {
      try {
        await axios.delete(`http://localhost:3005/api/payments/${id}`);
        setPaymentData((prev) => prev.filter((item) => item.id !== id));
      } catch (error) {
        console.error("Error deleting payment:", error);
        setPaymentData((prev) => prev.filter((item) => item.id !== id));
      }
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedPayment(null);
  };

  return (
    <div className="mb-4 mx-5">
      <Breadcrumb>
        <BreadcrumbItem href="#">Home</BreadcrumbItem>
        <BreadcrumbItem>Conference Registration Sites</BreadcrumbItem>
      </Breadcrumb>

      <div className="mb-3 center">
        <h3>List of Payments</h3>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 10 }}>
          <div className="mb-3 center">
            <Button variant="success" onClick={() => setShowModal(true)}>
              Add Payment
            </Button>
          </div>
        </Col>
      </Row>

      <PaymentTable
        paymentData={paymentData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <PaymentModal
        showModal={showModal}
        handleModalClose={handleModalClose}
        payment={selectedPayment}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default Payment;

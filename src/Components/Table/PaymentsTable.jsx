import React, { useEffect, useState } from 'react';
import { Table, Button } from 'react-bootstrap';
import PaymentModal from './PaymentModal';
import axios from 'axios';

const PaymentsTable = () => {
  const [payments, setPayments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = () => {
    axios.get('/api/payments')
      .then(res => setPayments(res.data))
      .catch(err => console.error('Error fetching payments:', err));
  };

  const handleEdit = (payment) => {
    setSelectedPayment(payment);
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedPayment(null);
    setShowModal(true);
  };

  const handleSave = () => {
    fetchPayments();
    setShowModal(false);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Payments</h4>
        <Button variant="primary" onClick={handleAdd}>Add Payment</Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Registration ID</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Payment Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {payments.length === 0 ? (
            <tr><td colSpan="6" className="text-center">No payments found.</td></tr>
          ) : (
            payments.map(payment => (
              <tr key={payment.id}>
                <td>{payment.id}</td>
                <td>{payment.registration_id}</td>
                <td>{payment.amount}</td>
                <td>{payment.method}</td>
                <td>{new Date(payment.payment_date).toLocaleString()}</td>
                <td>
                  <Button variant="outline-secondary" size="sm" onClick={() => handleEdit(payment)}>
                    Edit
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {showModal && (
        <PaymentModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          onSave={handleSave}
          payment={selectedPayment}
        />
      )}
    </>
  );
};

export default PaymentsTable;

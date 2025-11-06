import React, { useEffect, useState } from 'react';
import { Table, Button } from 'react-bootstrap';
import RecordsModal from './RecordsModal';
import axios from 'axios';

const RecordsTable = () => {
  const [records, setRecords] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = () => {
    axios.get('/api/records')
      .then(res => setRecords(res.data))
      .catch(err => console.error('Error fetching records:', err));
  };

  const handleEdit = (record) => {
    setSelectedRecord(record);
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedRecord(null);
    setShowModal(true);
  };

  const handleSave = () => {
    fetchRecords();
    setShowModal(false);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Attendance Records</h4>
        <Button variant="primary" onClick={handleAdd}>Log Attendance</Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Registration ID</th>
            <th>Session ID</th>
            <th>Check-in Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {records.length === 0 ? (
            <tr><td colSpan="6" className="text-center">No attendance records found.</td></tr>
          ) : (
            records.map(record => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.registration_id}</td>
                <td>{record.session_id}</td>
                <td>{new Date(record.check_in_time).toLocaleString()}</td>
                <td>{record.status}</td>
                <td>
                  <Button variant="outline-secondary" size="sm" onClick={() => handleEdit(record)}>
                    Edit
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {showModal && (
        <RecordsModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          onSave={handleSave}
          record={selectedRecord}
        />
      )}
    </>
  );
};

export default RecordsTable;

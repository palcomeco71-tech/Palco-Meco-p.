import React, { useEffect, useState } from 'react';
import { Table, Button } from 'react-bootstrap';
import AttendeeModal from './AttendeeModal';
import axios from 'axios';

const AttendeeTable = () => {
  const [attendees, setAttendees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedAttendee, setSelectedAttendee] = useState(null);

  useEffect(() => {
    fetchAttendees();
  }, []);

  const fetchAttendees = () => {
    axios.get('/api/attendees')
      .then(res => setAttendees(res.data))
      .catch(err => console.error('Error fetching attendees:', err));
  };

  const handleEdit = (attendee) => {
    setSelectedAttendee(attendee);
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedAttendee(null);
    setShowModal(true);
  };

  const handleSave = () => {
    fetchAttendees();
    setShowModal(false);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Attendees</h4>
        <Button variant="primary" onClick={handleAdd}>Add Attendee</Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Organization</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {attendees.length === 0 ? (
            <tr><td colSpan="5" className="text-center">No attendees found.</td></tr>
          ) : (
            attendees.map(att => (
              <tr key={att.id}>
                <td>{att.id}</td>
                <td>{att.first_name} {att.last_name}</td>
                <td>{att.email}</td>
                <td>{att.organization}</td>
                <td>
                  <Button variant="outline-secondary" size="sm" onClick={() => handleEdit(att)}>
                    Edit
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {showModal && (
        <AttendeeModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          onSave={handleSave}
          attendee={selectedAttendee}
        />
      )}
    </>
  );
};

export default AttendeeTable;

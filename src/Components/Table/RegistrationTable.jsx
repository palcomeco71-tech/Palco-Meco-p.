import React, { useEffect, useState } from 'react';
import { Table, Button } from 'react-bootstrap';
import SessionModal from './SessionModal';
import axios from 'axios';

const SessionTable = () => {
  const [sessions, setSessions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = () => {
    axios.get('/api/sessions')
      .then(res => setSessions(res.data))
      .catch(err => console.error('Error fetching sessions:', err));
  };

  const handleEdit = (session) => {
    setSelectedSession(session);
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedSession(null);
    setShowModal(true);
  };

  const handleSave = () => {
    fetchSessions();
    setShowModal(false);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Sessions</h4>
        <Button variant="primary" onClick={handleAdd}>Add Session</Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Conference ID</th>
            <th>Topic</th>
            <th>Speaker</th>
            <th>Schedule</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sessions.length === 0 ? (
            <tr><td colSpan="6" className="text-center">No sessions found.</td></tr>
          ) : (
            sessions.map(sess => (
              <tr key={sess.id}>
                <td>{sess.id}</td>
                <td>{sess.conference_id}</td>
                <td>{sess.topic}</td>
                <td>{sess.speaker}</td>
                <td>{new Date(sess.schedule).toLocaleString()}</td>
                <td>
                  <Button variant="outline-secondary" size="sm" onClick={() => handleEdit(sess)}>
                    Edit
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {showModal && (
        <SessionModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          onSave={handleSave}
          session={selectedSession}
        />
      )}
    </>
  );
};

export default SessionTable;

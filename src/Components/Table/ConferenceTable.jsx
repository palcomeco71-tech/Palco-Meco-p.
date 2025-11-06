import React, { useEffect, useState } from 'react';
import { Table, Button } from 'react-bootstrap';
import ConferenceModal from './ConferenceModal';
import axios from 'axios';

const ConferenceTable = () => {
  const [conferences, setConferences] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedConference, setSelectedConference] = useState(null);

  useEffect(() => {
    fetchConferences();
  }, []);

  const fetchConferences = () => {
    axios.get('/api/conferences')
      .then(res => setConferences(res.data))
      .catch(err => console.error('Error fetching conferences:', err));
  };

  const handleEdit = (conf) => {
    setSelectedConference(conf);
    setShowModal(true);
  };

  const handleAdd = () => {
    setSelectedConference(null);
    setShowModal(true);
  };

  const handleSave = () => {
    fetchConferences();
    setShowModal(false);
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4>Conferences</h4>
        <Button variant="primary" onClick={handleAdd}>Add Conference</Button>
      </div>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Location</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {conferences.length === 0 ? (
            <tr><td colSpan="6" className="text-center">No conferences found.</td></tr>
          ) : (
            conferences.map(conf => (
              <tr key={conf.id}>
                <td>{conf.id}</td>
                <td>{conf.title}</td>
                <td>{new Date(conf.start_date).toLocaleDateString()}</td>
                <td>{new Date(conf.end_date).toLocaleDateString()}</td>
                <td>{conf.location}</td>
                <td>
                  <Button variant="outline-secondary" size="sm" onClick={() => handleEdit(conf)}>
                    Edit
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {showModal && (
        <ConferenceModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          onSave={handleSave}
          conference={selectedConference}
        />
      )}
    </>
  );
};

export default ConferenceTable;

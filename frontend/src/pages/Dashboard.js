import React, { useEffect, useState } from "react";
import { Table, Container } from "react-bootstrap";
import axios from "axios";

const Dashboard = () => {
  const [disasters, setDisasters] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/disasters")
      .then((response) => {
        setDisasters(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4"> Reported Disasters </h2> 
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Type</th>
            <th>Location</th>
            <th>Severity</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {disasters.map((disaster, index) => (
            <tr key={disaster._id}>
              <td>{index + 1}</td>
              <td>{disaster.type}</td>
              <td>{disaster.location}</td>
              <td>{disaster.severity}</td>
              <td>{disaster.description}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default Dashboard;

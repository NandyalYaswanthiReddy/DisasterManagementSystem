import React, { useEffect, useState } from "react";

const DisasterList = () => {
    const [disasters, setDisasters] = useState([]);

    useEffect(() => {
        fetch("http://localhost:5000/api/disasters")
            .then((res) => res.json())
            .then((data) => setDisasters(data))
            .catch((err) => console.error("Error fetching disasters:", err));
    }, []);

    return (
        <div>
            <h2>Reported Disasters</h2>
            <ul>
                {disasters.map((disaster) => (
                    <li key={disaster._id}>
                        <strong>{disaster.type}</strong> - {disaster.location} (Severity: {disaster.severity})
                        <p>{disaster.description}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default DisasterList;

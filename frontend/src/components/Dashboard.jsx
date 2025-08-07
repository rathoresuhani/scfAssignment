import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [interns, setInterns] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/interns")
      .then((res) => res.json())
      .then((data) => setInterns(data))
      .catch((err) => console.error("Error fetching intern data:", err));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Intern Dashboard</h2>

      <div style={{ marginBottom: "20px" }}>
        <Link to="/leaderboard">Go to Leaderboard</Link> |{" "}
        <Link to="/">Logout</Link>
      </div>

      {interns.length > 0 ? (
        <>
          {interns.map((applicant, index) => (
            <div key={index} style={{ marginBottom: "40px" }}>
              <p>
                <strong>Name:</strong> {applicant.name}
              </p>
              <p>
                <strong>Referral Code:</strong> {applicant.referralCode}
              </p>
              <p>
                <strong>Donations:</strong> ₹{applicant.donations}
              </p>
              <hr />
            </div>
          ))}

         
          <div style={{ marginTop: "50px" }}>
            <h3>🎁 Rewards & Unlockables</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li>🏅 Bronze Badge - ₹500</li>
              <li>🥈 Silver Badge - ₹1000</li>
              <li>🥇 Gold Badge - ₹1500</li>
            </ul>
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Dashboard;

import React, { useState, useEffect } from "react";

function Leaderboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/interns/leaderboard")
      .then((res) => res.json())
      .then((data) => {
        console.log("Leaderboard Data:", data);
        setData(data)});
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>🏆 Leaderboard</h2>
      <table
        border="1"
        style={{ margin: "auto", width: "70%", padding: "10px" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Donations</th>
          </tr>
        </thead>
        <tbody>
          {data.map((entry, idx) => (
            <tr key={idx}>
              <td>{entry.name}</td>
              <td>₹{entry.donations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;

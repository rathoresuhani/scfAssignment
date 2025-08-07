const getInternData = (req,res) =>{
    res.json([
    { name: "Suhani Rathore", referralCode: "suhani2025", donations: 1200 },
    { name: "John Doe", referralCode: "john2025", donations: 1100 },
    { name: "Alice", referralCode: "alice2025", donations: 800 },
    { name: "Bob", referralCode: "bob2025", donations: 600 },
  ]);
};

const getLeaderboardData = (req,res) =>{
  res.json([
    {name:"Suhani", referralCode:"suhani2025", donations:1200},
    {name:"John", referralCode:"john2025", donations:1500},
    {name:"Doe", referralCode:"doe2025", donations:1000},
    {name:"Alice", referralCode:"alice2025", donations:800},
    {name:"Bob", referralCode:"bob2025", donations:600},
  ]);
}

module.exports = {
  getInternData,
  getLeaderboardData,
}
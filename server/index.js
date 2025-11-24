const express = require('express');
const aws = require("./aws/aws-methods")
const database = require("./database/database-methods")

const app = express();
const PORT = 3000; 
app.use(express.json());



// Define the /song-data endpoint
app.get('/song-data/:id', async (req, res) => {
    const songID = req.params;

    const songLink = await aws.
    res.json(songData);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

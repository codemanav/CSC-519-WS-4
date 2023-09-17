const express = require('express'); // Import our Express dependency


const app = express(); // Create a new server instance
const PORT = 80; // Port number we want to use of this server
const html_path = __dirname + '/template/'; // HTML files folder

// Set up Middleware to serve static content
app.use(express.static('static'));


app.get('/', (req, res) => {
    res.sendFile(html_path + 'dashboard.html');
});



app.listen(PORT, () => console.log(`Server listening on port: ${PORT}`));
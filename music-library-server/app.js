const express = require('express');
const cors = require('cors');
const musicService = require('./musicService.js');
const app = express();
const port = 3000;

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/api/music/all', (req, res) => {
    const data = musicService.getAll();
    res.json(data);
});

app.get('/api/music', (req, res) => {
    if (req.query.id === undefined) {
        res.status(400).send('Missing the query string parameter \'id\'!');
    }

    const id = parseInt(req.query.id);
    if (isNaN(id)) {
        res.status(400).send('The \'id\' parameter MUST be an integer value!');
    }
    
    const music = musicService.getById(id);

    if (music != null) {
        res.json(music);
    } else {
        res.status(404).send(`The music with an id of ${id} could not be found!`);
    }
});

app.post('/api/music', (req, res) => {
    // Code is optimistic and assumes the body will have all the necessary data
    const { title, duration, artist } = req.body;

    const music = musicService.addMusic(title, duration, artist);

    res.status(201);
    res.location(`/api/music?id=${music.id}`);
    res.send();
});

app.listen(port, () => {
    console.log(`Music Library API Server listening on port ${port}`);
});
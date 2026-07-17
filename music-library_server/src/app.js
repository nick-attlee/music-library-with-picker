const express = require('express');
const cors = require('cors');
const musicService = require('./musicService.js');
const genreService = require('./genreService.js');
const app = express();
const port = normalizePort(process.env.PORT || '3000');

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
        // No point executing the remaining handler code so leave the function early
        return;
    }

    const id = parseInt(req.query.id);
    if (isNaN(id)) {
        res.status(400).send('The \'id\' parameter MUST be an integer value!');
        // No point executing the remaining handler code so leave the function early
        return;
    }

    const music = musicService.getById(id);

    if (music === null) {
        res.status(404).send(`The music with an id of ${id} could not be found!`);
    } else {
        res.json(music);
    }
});

app.post('/api/music', (req, res) => {
    // Code is optimistic and assumes the body will have all the necessary data
    const { title, duration, artist, genreId } = req.body;

    const genre = genreService.getById(genreId);

    if (genre === null) {
        res.status(400).send(`The genre with an id of ${genreId} could not be found!`)
    } else {
        const music = {
            id: 0,
            title: title,
            duration: duration,
            artist: artist,
            genre: {
                id: genre.id,
                name: genre.name
            }
        };

        musicService.addMusic(music);

        res.status(201);
        res.location(`/api/music?id=${music.id}`);
        res.send();
    }
});

app.put('/api/music', (req, res) => {
    // Code is optimistic and assumes the body will have all the necessary data
    const { id, title, duration, artist, genreId } = req.body;

    const music = musicService.getById(id);
    const genre = genreService.getById(genreId);

    if (music === null) {
        res.status(404).send(`The music with an id of ${id} could not be found!`);
    } else if (genre === null) {
        res.status(400).send(`The genre with an id of ${genreId} could not be found!`)
    } else {
        // Update all the fields on the music object
        music.title = title;
        music.duration = duration;
        music.artist = artist;
        music.genre = {
            id: genre.id,
            name: genre.name
        };

        musicService.updateMusic(music);
        res.send();
    }
});

app.get('/api/genres', (req, res) => {
    const genres = genreService.getAll();

    res.json(genres);
});

app.listen(port, () => {
    console.log(`Music Library API Server listening on port ${port}`);
});

/**
 * Normalize a port into a number, string, or false.
 */

function normalizePort(val) {
    var port = parseInt(val, 10);

    if (isNaN(port)) {
        // named pipe
        return val;
    }

    if (port >= 0) {
        // port number
        return port;
    }

    return false;
}

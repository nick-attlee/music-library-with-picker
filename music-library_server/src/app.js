const express = require('express');
const cors = require('cors');
const musicService = require('./musicService.js');
const genreService = require('./genreService.js');
const app = express();
const port = 3000;

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/api/music/all', (req, res) => {
    const data = musicService.getAll();
    const result = data.map((music) => {
        const genre = genreService.getById(music.genreId);

        return {
            id: music.id,
            title: music.title,
            duration: music.duration,
            artist: music.artist,
            genre: {
                id: genre.id,
                name: genre.name
            }
        };
    });
    res.json(result);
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

    if (music !== null) {
        const genre = genreService.getById(music.genreId);
        
        res.json({
            id: music.id,
            title: music.title,
            duration: music.duration,
            artist: music.artist,
            genre: {
                id: genre.id,
                name: genre.name
            }
        });
    } else {
        res.status(404).send(`The music with an id of ${id} could not be found!`);
    }
});

app.post('/api/music', (req, res) => {
    // Code is optimistic and assumes the body will have all the necessary data
    const { title, duration, artist, genreId } = req.body;

    const music = {
        id: 0,
        title: title,
        duration: duration,
        artist: artist,
        genreId: genreId
    };

    musicService.addMusic(music);

    res.status(201);
    res.location(`/api/music?id=${music.id}`);
    res.send();
});

app.put('/api/music', (req, res) => {
    // Code is optimistic and assumes the body will have all the necessary data
    const { id, title, duration, artist, genreId } = req.body;

    const music = musicService.getById(id);

    if (music === null) {
        res.status(404).send(`The music with an id of ${id} could not be found!`);
    } else {
        // Update all the fields on the music object
        music.title = title;
        music.duration = duration;
        music.artist = artist;
        music.genreId = genreId;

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
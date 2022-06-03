const musicData = require('./data/music.js');

function getAll() {
    return musicData;
}

function getById(id) {
    for (const music of musicData) {
        if (music.id === id) {
            return music;
        }
    }

    return null;
}

function addMusic(music) {
    music.id = getNextId();
    music.genreId = 0;

    musicData.push(music);
}

function updateMusic(music) {
    const musicIndex = musicData.findIndex((m) => m.id === music.id);
    if (musicIndex != -1) {
        musicData[musicIndex] = music;
    }
}


let lastId = 2;

function getNextId() {
    const nextId = lastId + 1;
    lastId = nextId;
    return nextId;
}

module.exports.getAll = getAll;
module.exports.getById = getById;
module.exports.addMusic = addMusic;
module.exports.updateMusic = updateMusic;

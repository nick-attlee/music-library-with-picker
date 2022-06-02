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

function addMusic(title, duration, artist) {
    const music = {
        id: getNextId(),
        title: title,
        duration: duration,
        artist: artist
    };

    musicData.push(music);

    return music;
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

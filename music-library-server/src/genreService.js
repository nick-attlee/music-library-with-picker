const genreData = require('./data/genres.js');

function getAll() {
    return genreData.slice();
}

function getById(id) {
    for (const genre of genreData) {
        if (genre.id === id) {
            return genre;
        }
    }

    return null;
}

module.exports.getAll = getAll;
module.exports.getById = getById;
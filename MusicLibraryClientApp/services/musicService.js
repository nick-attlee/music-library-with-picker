const baseUrl = 'http://localhost:5298';

export function getMusicFromApi() {
    const relUrl = '/MusicLibraryWebService.asmx/GetLibrary';

    return fetch(new URL(relUrl, baseUrl),
        {
            headers: {
                'Content-Type': 'application/json'
            },
        })
        .then((response) => {
            // Check if the response returned was free of errors
            if (response.ok) {
                // Convert body data from json text to in-memory objects
                return response.json();
            }
            
            return Promise.reject('There was some error getting data from the service')
        });
}

export function postMusicToApi(title, duration, artist) {
    const relUrl = '/MusicLibraryWebService.asmx/AddMusic';

    return fetch(new URL(relUrl, baseUrl),
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                duration: duration,
                artist: artist
            })
        });
}
const baseUrl = 'http://localhost:3000';

export function getMusicFromApi() {
    const relUrl = '/api/music/all';

    return fetch(new URL(relUrl, baseUrl))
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
    const relUrl = '/api/music';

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
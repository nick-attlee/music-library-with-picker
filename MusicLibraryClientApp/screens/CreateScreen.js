import React, { useState } from 'react';
import { View, Button, StyleSheet, TextInput } from 'react-native';
import { postMusicToApi } from '../services/musicService';


export default function CreateScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [duration, setDuration] = useState('');
    const [artist, setArtist] = useState('');

    const saveMusic = function() {
        const durationNum = convertToInt(duration);

        postMusicToApi(title, durationNum, artist)
        .then(response => {
            // If the submission worked, redirect to home screen
            if (response.ok) {
                navigation.navigate('Home');
            }
        })
        .catch((error) => {
            console.error(error);
        });
    }

    return (
        <View style={styles.container}>
            <TextInput placeholder="Enter title" value={title}
                onChangeText={(text) => setTitle(text)}/>
            <TextInput placeholder="Enter duration" value={duration}
                onChangeText={(text) => setDuration(text)}/>
            <TextInput placeholder="Enter artist" value={artist}
                onChangeText={(text) => setArtist(text)}/>
            <Button
                onPress={(e) => saveMusic()}
                title="Add Music"
            />
        </View>
    )
}

function convertToInt(text) {
    const num = parseInt(text, 10);
    if (isNaN(num)) {
        return 0;
    }
    else {
        return num;
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
    },
});
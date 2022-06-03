import { useFocusEffect } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import { View, FlatList, Text, StyleSheet, ActivityIndicator, Button } from 'react-native';
import { getMusicFromApi } from '../services/musicService';


export default function HomeScreen({ navigation }) {
    // const navigation = props.navigation;
    // const { navigation } = props;
    const [music, setMusic] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useFocusEffect(React.useCallback(() => {
        getMusicFromApi()
            .then((data) => setMusic(data.d))
            .catch((error) => { console.error(error) })
            .finally(() => setIsLoading(false));
    }, []));

    return (
        <View style={styles.container}>
            <Button title="Add Music" onPress={(e) => navigation.navigate('Create')} />
            {isLoading ? <ActivityIndicator /> : (
                <FlatList
                    data={music}
                    keyExtractor={(item) => item.Id}
                    renderItem={({ item }) => (
                        <Text>{item.Title}, {item.Artist}</Text>
                    )}
                />
            )}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
    },
});

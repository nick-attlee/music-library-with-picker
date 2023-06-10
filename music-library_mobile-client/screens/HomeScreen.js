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
        async function fetchData() {
            try {
                const data = await getMusicFromApi();
                setMusic(data);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        }

        fetchData();
        
        // Old version using promises
        // getMusicFromApi()
        //     .then((data) => setMusic(data))
        //     .catch((error) => { console.error(error) })
        //     .finally(() => setIsLoading(false));
    }, []));

    return (
        <View style={styles.container}>
            <Button title="Add Music" onPress={(e) => navigation.navigate('Create')} />
            {isLoading ? <ActivityIndicator /> : (
                <FlatList
                    data={music}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <MusicItem item={item} navigation={navigation} />
                    )}
                />
            )}
        </View>
    )
}

function MusicItem(props) {
    const item = props.item;
    const navigation = props.navigation;

    return (
        <View style={[styles.musicItem, { backgroundColor: 'beige ' }]}>
            <View style={styles.itemText}>
                <View>
                    <Text style={{ fontSize: 14, fontWeight: 'bold' }}>{item.title}</Text>
                </View>
                <View style={{ flexDirection: 'row' }}>
                    <Text>{item.artist}</Text>
                    <Text style={{ marginLeft: 10 }}>{item.genre.name}</Text>
                </View>
            </View>
            <View style={{ width: 75 }}>
                <Button title="Edit" onPress={() =>
                    navigation.navigate('Edit', { id: item.id })}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingLeft: 5,
        paddingRight: 5,
    },
    musicItem: {
        flexDirection: 'row',
        height: 50,
        paddingTop: 5,
    },
    itemText: {
        flex: 1,
        flexDirection: 'column',
        paddingLeft: 10,
        paddingTop: 2,
        marginRight: 5,
        backgroundColor: 'purple',
    },
});

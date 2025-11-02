import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const users = ['vamshi', 'krishna', 'carl', 'lanaya']

export default function Users() {
    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                renderItem={({ item }) => <View style={styles.view}>
                    <Text style={styles.user}>{item}</Text>
                </View>}
                style={styles.container}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#44c446ff',
        flex: 1
    },
    view: {
        backgroundColor: 'cyan',
        paddingVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 20,
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        margin: 10,
        borderColor: 'pink',
        borderWidth: 5
    },
    user: {
        fontSize: 20,
        fontWeight: 600
    }
})
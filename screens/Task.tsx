import { StyleSheet, Text, View, Pressable } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from './LoginScreen'

type Task = {
    title: string,
    description: string,
    deadline: string,
    assignedTo: string[]
}

type TaskProp = {
    task: Task
}

const Task = ({ task }: TaskProp) => {

    const navigator = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

    return (
        <Pressable>
            <View style={styles.container}>
                <Text>{task.title}</Text>
                <Text>{task.deadline}</Text>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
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
    title: {
        fontSize: 20,
        fontWeight: 600
    }
})

export default Task
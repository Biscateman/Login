import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import Task from './Task'
import { supabase } from '../src/lib/supabase'


type TaskType = {
    title: string,
    description: string,
    deadline: string,
    assignedTo: string[]
}


const UserHomeScreen = () => {
    const [tasks, setTasks] = useState<TaskType[]>([])

    const fetchTasks = async () => {
        let { data, error } = await supabase
            .from('tasks')
            .select('*')

        if (error) console.log(error)
        else {
            if (data) setTasks(data)
        }
    }

    useEffect(() => {
        fetchTasks()
    }, [])

    return (
        <View style={styles.container}>
            <FlatList
                data={tasks}
                renderItem={({ item }) => <Task task={item} />}
                style={styles.container}
            />
        </View>
    )
}

export default UserHomeScreen

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#44c446ff',
        flex: 1
    }
})
import { Platform, StyleSheet, Text, TextInput, View, KeyboardAvoidingView, Button } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from './LoginScreen'
import { supabase } from '../src/lib/supabase'

export default function AddTask() {

    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [deadline, setDeadline] = useState('')
    const [assignedUsers, setAssignedUsers] = useState('')

    const handleAddTask = async () => {

        const { data, error } = await supabase
            .from('tasks')
            .insert([
                { title, description, deadline, assignedTo: [assignedUsers] },
            ])
            .select()

        if (error) console.log(error)
        else {
            navigation.navigate('AdminHomeScreen')
        }
    }

    return (
        <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={Platform.OS === 'ios' ? 400 : 0} style={styles.container}>
            <View style={styles.form} >
                <Text style={styles.label} >Title</Text>
                <TextInput
                    style={styles.input}
                    placeholder='Enter your title'
                    value={title}
                    onChangeText={setTitle}
                    autoCapitalize='none'
                />

                <Text style={styles.label}>Description</Text>
                <TextInput
                    style={styles.input}
                    placeholder='Enter your description'
                    value={description}
                    onChangeText={setDescription}
                    autoCapitalize='none'
                />

                <Text style={styles.label}>Deadline</Text>
                <TextInput
                    style={styles.input}
                    placeholder='Enter your deadline'
                    value={deadline}
                    onChangeText={setDeadline}
                    autoCapitalize='none'
                />

                <Text style={styles.label}>Assign to Users</Text>
                <TextInput
                    style={styles.input}
                    placeholder='Enter your users'
                    value={assignedUsers}
                    onChangeText={setAssignedUsers}
                    autoCapitalize='none'
                />

                <Button title='Add Task' onPress={handleAddTask} />
            </View>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    form: {
        backgroundColor: "white",
        padding: 20,
        borderRadius: 10,
        shadowColor: 'black',
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
    },
    label: {
        fontSize: 16,
        marginBottom: 5,
        fontWeight: 'bold',
    },
    input: {
        height: 40,
        borderColor: '#ddd',
        borderWidth: 1,
        marginBottom: 15,
        padding: 10,
        borderRadius: 5,
    },
    errorText: {
        color: 'red',
        marginBottom: 10,
    }
});
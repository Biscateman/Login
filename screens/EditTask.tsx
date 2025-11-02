import { Button, Platform, StyleSheet, Text, TextInput, KeyboardAvoidingView, View } from 'react-native'
import React from 'react'
import { useState } from 'react'
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from './LoginScreen';
import { supabase } from '../src/lib/supabase';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type EditTaskProp = RouteProp<RootStackParamList, 'EditTask'>

const EditTask = () => {

    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>()


    const route = useRoute<EditTaskProp>();
    const task = route.params

    const [title, setTitle] = useState(task.title)
    const [description, setDescription] = useState(task.description)
    const [deadline, setDeadline] = useState(task.deadline)
    const [assignedTo, setAssignedTo] = useState(task.assignedTo.join(','))

    const oldTask = {
        title: task.title,
        description: task.description,
        deadline: task.deadline,
        assignedTo: task.assignedTo
    }

    const handleAddTask = async () => {


        const { data, error } = await supabase
            .from('tasks')
            .update({ "title": title, "description": description, "deadline": deadline, "assignedTo": assignedTo.split(' ') })
            .eq('title', oldTask.title)
            .select()

        if (error) console.log(error)
        else navigation.navigate('AdminHomeScreen')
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
                {/* {errors.username ? <Text style={styles.errorText}>{errors.username}</Text> : null} */}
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
                    value={assignedTo}
                    onChangeText={setAssignedTo}
                    autoCapitalize='none'
                />

                <Button title='Finish Editing' onPress={handleAddTask} />
            </View>
        </KeyboardAvoidingView>
    )
}

export default EditTask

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
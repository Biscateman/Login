import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Tasks from './Tasks'
import Users from './Users'
import { Ionicons } from '@expo/vector-icons'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from './LoginScreen'

const Tab = createBottomTabNavigator()

export default function AdminHomeScreen() {

    const navigator = useNavigation<NativeStackNavigationProp<RootStackParamList>>()
    return (
        <Tab.Navigator>
            <Tab.Screen name='Tasks' component={Tasks}
                options={{
                    headerRight: () => (
                        <Pressable style={styles.headerRight} onPress={() => {
                            navigator.navigate('AddTask')
                        }}>
                            <Ionicons name="add" size={24} color="black" />
                            <Text>Add Item</Text>
                        </Pressable>
                    )
                }} />
            <Tab.Screen name='Users' component={Users} />
        </Tab.Navigator>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'f5f5f5',
    },
    headerRight: {
        borderWidth: 1,
        padding: 5,
        borderRadius: 20,
        borderColor: '#44c4c4',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f3f3'
    }
})
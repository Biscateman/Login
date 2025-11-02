import { Pressable, StyleSheet, Text } from 'react-native'
import React from 'react'
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://dibxhtynmzncfurffjnk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpYnhodHlubXpuY2Z1cmZmam5rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExODgyNTYsImV4cCI6MjA3Njc2NDI1Nn0.SPUbX-pD4_Fdq_2RYxGnQutp9zTPBE6Ebal4w5Zzq_Y';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

const TestScreen = () => {

    const handleClick = async () => {

        console.log('clicked')

        const { data, error } = await supabase
            .from('users')
            .select('*');

        if (error) {
            console.error('Error fetching data:', error.message);
        } else {
            console.log('Fetched data:', data);
        }

    }

    return (
        <Pressable style={styles.container} onPress={handleClick}>
            <Text>TestScreen</Text>
        </Pressable>
    )
}

export default TestScreen

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 5,
        borderColor: 'red',
        backgroundColor: '#f5f5f5'
    }
})
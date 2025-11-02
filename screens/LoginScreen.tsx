import { StyleSheet, Text, View, TextInput, Button, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { supabase } from '../src/lib/supabase';

export type RootStackParamList = {
  Home: undefined;
  Signup: undefined;
  AdminHomeScreen: undefined;
  TaskDetails: {
    title: string,
    description: string,
    deadline: string,
    assignedTo: string[],
    userStatus: string,
    adminStatus: string,
  };
  AddTask: undefined;
  UserHomeScreen: undefined
  EditTask: {
    title: string,
    description: string,
    deadline: string,
    assignedTo: string[],
    userStatus: string,
    adminStatus: string,
  }
};

const LoginScreen = () => {

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  type Error = {
    email?: string,
    password?: string,
    invalid?: string
  }

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<Error>({})
  const [loading, setLoading] = useState(false)


  const validateForm = () => {
    let errors: Error = {}

    if (!email) errors.email = 'Email is required'
    if (!password) errors.password = 'Password is required'

    setErrors(errors)

    return Object.keys(errors).length === 0
  }

  let user = {
    role: '',
    email: ''
  }

  const handleSubmit = async () => {
    setLoading(true)
    if (validateForm()) {

      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) console.log(error)
      else {
        let { data, error } = await supabase
          .from('users')
          .select("*").eq('email', email)
        if (error) console.log(error)
        else {
          if (data) user = data[0]
        }
      }

      if (user.role === 'admin') {
        navigation.reset({
          index: 0,
          routes: [{ name: 'AdminHomeScreen', params: { username: user.email } }],
        })
      } else {
        navigation.reset({
          index: 0,
          routes: [{ name: 'UserHomeScreen', params: { username: user.email } }],
        })
      }

    }
    setLoading(false)
  }

  return (
    <KeyboardAvoidingView behavior='padding' keyboardVerticalOffset={Platform.OS === 'ios' ? 400 : 0} style={styles.container}>
      <View style={styles.form} >
        <Text style={styles.label} >Email</Text>
        <TextInput
          style={styles.input}
          placeholder='Enter your email'
          value={email}
          onChangeText={setEmail}
          autoCapitalize='none'
        />
        {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder='Enter your password'
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        {errors.password ? <Text style={styles.errorText}>{errors.password}</Text> : null}

        {errors.invalid ? <Text style={styles.errorText}>{errors.invalid}</Text> : null}

        <Button title={loading ? 'Logging in...' : 'Login'} onPress={handleSubmit} disabled={loading} />
        <Text></Text>
        <Button title='Signup' onPress={() => navigation.navigate('Signup')} />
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

export default LoginScreen
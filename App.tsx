import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import AdminHomeScreen from './screens/AdminHomeScreen';
import TaskDetails from './screens/TaskDetails';
import AddTask from './screens/AddTask';
import UserHomeScreen from './screens/UserHomeScreen';
import TestScreen from './screens/TestScreen';
import QueryProvider from './src/providers/QueryProvider';
import EditTask from './screens/EditTask';

const Stack = createNativeStackNavigator()

export default function App() {

  return (
    <NavigationContainer>
      <QueryProvider>
        <Stack.Navigator initialRouteName='Home'>
          <Stack.Screen name='Test' component={TestScreen} />
          <Stack.Screen name='Home' component={LoginScreen} />
          <Stack.Screen name='Signup' component={SignupScreen} />
          <Stack.Screen name='AdminHomeScreen' component={AdminHomeScreen}
            options={{
              headerShown: false
            }}
          />
          <Stack.Screen name='TaskDetails' component={TaskDetails}
            options={{
              headerBackTitle: 'Tasks',
            }} />
          <Stack.Screen name='AddTask' component={AddTask}
            options={{
              headerBackTitle: 'Tasks',
            }} />
          <Stack.Screen name='EditTask' component={EditTask}
            options={{
              headerBackTitle: 'Tasks'
            }}
          />
          <Stack.Screen name='UserHomeScreen' component={UserHomeScreen} />
        </Stack.Navigator>
      </QueryProvider>
    </NavigationContainer>
  );
}


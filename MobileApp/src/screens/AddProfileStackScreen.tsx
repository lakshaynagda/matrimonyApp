import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import AddProfileScreen from './AddProfileScreen';
import AddProfileFormScreen from './AddProfileFormScreen';

const Stack = createStackNavigator();

const AddProfileStackScreen = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AddProfileMain" component={AddProfileScreen} />
    <Stack.Screen name="AddProfileForm" component={AddProfileFormScreen} />
  </Stack.Navigator>
);

export default AddProfileStackScreen;
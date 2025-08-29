import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ChatScreen from './ChatScreen';
import ChatWindow from './ChatWindow';

const Stack = createStackNavigator();

type RouteParams = {
  senderPhone?: string;
};

const ChatStackScreen = ({ route }: { route: { params?: RouteParams } }) => {
  const senderPhone = route?.params?.senderPhone || '';

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="ChatScreen"
        component={ChatScreen}
        initialParams={{ senderPhone }}
      />
      <Stack.Screen name="ChatWindow" component={ChatWindow} />
    </Stack.Navigator>
  );
};

export default ChatStackScreen;

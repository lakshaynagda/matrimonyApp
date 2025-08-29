import React, { useEffect, useState, useRef } from 'react';
import {
  View, Text, FlatList, TextInput,
  TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import socket from '../utils/socket';

const ChatWindow = ({ route, navigation }: any) => {
  const { chatId, senderPhone, receiverPhone, otherUserName } = route.params || {};

  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    if (!senderPhone || !receiverPhone || !chatId) {
      Alert.alert("Missing Chat Info", `sender: ${senderPhone}, receiver: ${receiverPhone}, chatId: ${chatId}`);
      return;
    }

    socket.emit('join', senderPhone);

    socket.emit('getMessages', chatId, (msgs: any[]) => {
      setMessages(msgs);
    });

    socket.on('receiveMessage', (msg: any) => {
      if (msg.chatId === chatId) {
        setMessages(prev => [...prev, msg]);
      }
    });

    socket.emit('markAsRead', { chatId, userPhone: senderPhone });

    return () => {
      socket.off('receiveMessage');
    };
  }, [chatId, senderPhone]);

  const sendMessage = () => {
    if (!input.trim()) {
      Alert.alert("Empty message", "Type something before sending.");
      return;
    }

    if (!senderPhone || !receiverPhone || !chatId) {
      Alert.alert("Missing Params", `sender: ${senderPhone}, receiver: ${receiverPhone}, chatId: ${chatId}`);
      return;
    }

    const msg = {
      chatId,
      sender: senderPhone,
      receiver: receiverPhone,
      text: input,
    };

    socket.emit('sendMessage', msg, (savedMsg: any) => {
      if (savedMsg?.error) {
        Alert.alert("Server Error", savedMsg.error);
        return;
      }

      setMessages(prev => [...prev, savedMsg]);
      setInput('');
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{otherUserName || receiverPhone}</Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <View style={[
            styles.msgBubble,
            item.sender === senderPhone ? styles.myMsg : styles.otherMsg
          ]}>
            <Text style={styles.msgText}>{item.text}</Text>
            <Text style={styles.tick}>{item.status === 'read' ? '✓✓' : '✓'}</Text>
          </View>
        )}
        contentContainerStyle={{ padding: 10 }}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message"
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginTop: 4,
    backgroundColor: '#5B7CFA',
    paddingHorizontal: 16,
    paddingTop: 35,
  },
  backBtn: {
    color: '#fff',
    fontSize: 22,
    marginRight: 12
  },
  headerTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18
  },
  msgBubble: {
    marginVertical: 4,
    padding: 10,
    borderRadius: 12,
    maxWidth: '75%',
    flexDirection: 'row',
    alignItems: 'center'
  },
  myMsg: {
    backgroundColor: '#DCF8C6',
    alignSelf: 'flex-end'
  },
  otherMsg: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#eee'
  },
  msgText: {
    fontSize: 16,
    marginRight: 8
  },
  tick: {
    fontSize: 14,
    color: '#888'
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#eee',
    marginBottom: 80,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    padding: 10,
    marginRight: 10,
    backgroundColor: '#fff'
  },
  sendBtn: {
    backgroundColor: '#5B7CFA',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 18
  },
});

export default ChatWindow;

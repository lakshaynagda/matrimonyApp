import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator
} from 'react-native';
import socket from '../utils/socket';

const ChatScreen = ({ navigation, route }: any) => {
  const { senderPhone } = route?.params || {};
  const [chatList, setChatList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!senderPhone) return;

    socket.emit('join', senderPhone);

    socket.emit('getChatList', senderPhone, (chats: any[]) => {
      setChatList(chats);
      setLoading(false);
    });

    // Optional real-time updates
    // socket.on('receiveMessage', () => { refresh chat list });

  }, [senderPhone]);

  const openChat = (chat: any) => {
    navigation.navigate('ChatWindow', {
      chatId: chat._id,
      senderPhone,
      receiverPhone: chat.otherUserName,
      otherUserName: chat.otherUserName
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator size="large" color="#5B7CFA" />
      </View>
    );
  }

  return (
    <FlatList
      data={chatList}
      keyExtractor={(item) => item._id}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.chatItem} onPress={() => openChat(item)}>
          <View>
            <Text style={styles.name}>{item.otherUserName}</Text>
            <Text style={styles.lastMsg}>{item.lastMessage?.text || 'No messages yet'}</Text>
          </View>
          {item.unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.unreadCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      )}
      contentContainerStyle={{ padding: 10 }}
    />
  );
};

const styles = StyleSheet.create({
  chatItem: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333'
  },
  lastMsg: {
    fontSize: 14,
    color: '#777',
    marginTop: 4
  },
  badge: {
    backgroundColor: '#5B7CFA',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  loadingBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});

export default ChatScreen;

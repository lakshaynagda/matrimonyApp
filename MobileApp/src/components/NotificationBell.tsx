import React, { useState, useEffect } from 'react';
import {
  View, TouchableOpacity, Text,
  StyleSheet, FlatList, Image, Alert
} from 'react-native';
import { useNotifications } from '../context/NotificationContext';
import { io } from 'socket.io-client';

const socket = io('http://10.0.2.2:3000');

const NotificationBell = () => {
  const { notifications, addNotification, markAllAsRead, clearAll } = useNotifications();
  const [panelVisible, setPanelVisible] = useState(false);

  useEffect(() => {
    const handler = (notification: any) => {
      Alert.alert('Notification Received', notification.message);
      const newNotif = { ...notification, id: Date.now().toString() };
      addNotification(newNotif);
    };
    socket.on('receiveNotification', handler);
    return () => {
      socket.off('receiveNotification', handler);
    };
  }, [addNotification]);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <View style={{ position: 'relative' }}>
      <TouchableOpacity
        onPress={() => {
          setPanelVisible(!panelVisible);
          markAllAsRead();
        }}
      >
        <Image
          source={require('../images/Bell.png')}
          style={{ width: 30, height: 30, tintColor: '#fff' }}
        />
        {unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{unreadCount}</Text>
          </View>
        )}
      </TouchableOpacity>

      {panelVisible && (
        <View style={styles.panel}>
          <FlatList
            data={notifications}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <>
                <Text style={styles.notificationText}>{item.message}</Text>
                <View style={styles.divider} />
              </>
            )}
            ListEmptyComponent={
              <Text style={[styles.notificationText, { textAlign: 'center' }]}>
                No notifications
              </Text>
            }
          />
          <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -6,
    top: -6,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 5,
    zIndex: 1000,
    borderWidth: 2,
    borderColor: '#fff',
  },
  badgeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'center',
  },
  panel: {
    position: 'absolute',
    top: 45,
    right: 0,
    width: 350,
    maxHeight: 400,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#5B7CFA',
    padding: 12,
    paddingBottom: 35,
    elevation: 30,
    zIndex: 2000,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
  },
  notificationText: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#0000007c',
    marginVertical: 4,
  },
  clearBtn: {
    position: 'absolute',
    bottom: 8,
    right: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: '#5B7CFA',
    borderRadius: 6,
  },
  clearText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
});

export default NotificationBell;

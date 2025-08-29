import React from 'react';
import NotificationBell from '../components/NotificationBell';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Image } from 'react-native';

type CustomHeaderProps = {
  showNotification?: boolean; // default true
  showTranslation?: boolean;  // default true
  onTranslatePress?: () => void;
  onNotificationPress?: () => void;
};

const CustomHeader: React.FC<CustomHeaderProps> = ({
  showNotification = true,
  showTranslation = true,
  onTranslatePress,
  onNotificationPress,
}) => (
  <SafeAreaView style={styles.safeArea}>
    <View style={styles.header}>
      <Text style={styles.title}>Matrimony</Text>
      <View style={styles.icons}>
        {showNotification && (
          <View style={styles.iconBtn}>
            <NotificationBell />
          </View>
        )}
        {showTranslation && (
          <TouchableOpacity onPress={onTranslatePress} style={styles.iconBtn}>
            <Image
              source={require('../images/Language.png')}
              style={styles.avatar}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#5B7CFA',
  },
  header: {
    backgroundColor: '#5B7CFA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 25,
    // Remove marginTop: 20, SafeAreaView handles it
  },
  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  icons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10, // For spacing between icons (React Native 0.71+)
  },
  iconBtn: {
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 30,
    height: 30,
    tintColor: '#fff',
  },
});

export default CustomHeader;
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import ProfileCard from '../components/ProfileCard';
import CustomHeader from '../components/CustomHeader';
import axios from 'axios';

const AddProfileScreen = ({ navigation, route }: any) => {
  const [myProfiles, setMyProfiles] = useState<any[]>([]);
  const userPhone = route.params?.userPhone;

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const res = await axios.get('http://10.0.2.2:3000/api/add/allprofiles');
        const filtered = res.data.filter(
          (profile: any) => profile.createdByUserPhone === userPhone
        );
        setMyProfiles(filtered);
      } catch (err) {
        console.log('Error fetching profiles:', err.message);
        Alert.alert('Error', 'Could not fetch profiles');
      }
    };

    const unsubscribe = navigation.addListener('focus', fetchProfiles);
    return unsubscribe;
  }, [navigation]);

  const handleDelete = async (profileId: string) => {
    Alert.alert(
      'Confirm Delete',
      'Are you sure you want to delete this profile?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              await axios.delete(
                `http://10.0.2.2:3000/api/add/deleteprofile/${profileId}`
              );
              setMyProfiles(prev =>
                prev.filter(p => p._id !== profileId && p.id !== profileId)
              );
              Alert.alert('Deleted!', 'Profile has been deleted.');
            } catch (err) {
              Alert.alert('Error', 'Failed to delete profile.');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <CustomHeader />
      <Text style={styles.sectionTitle}>My Profiles</Text>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {myProfiles.length > 0 ? (
          myProfiles.map(profile => (
            <ProfileCard
              key={profile._id || profile.id}
              name={profile.fullName}
              age={profile.age}
              gender={profile.gender}
              zone={profile.zone}
              onPress={() => {
                Alert.alert(
                  'Options',
                  'What do you want to do?',
                  [
                    {
                      text: 'Edit',
                      onPress: () =>
                        navigation.navigate('AddProfileForm', { profile }),
                    },
                    {
                      text: 'Delete',
                      onPress: () => handleDelete(profile._id || profile.id),
                      style: 'destructive',
                    },
                    { text: 'Cancel', style: 'cancel' },
                  ],
                  { cancelable: true }
                );
              }}
            />
          ))
        ) : (
          <Text style={{ textAlign: 'center', color: '#888', marginTop: 6 }}>
            No profiles created by you yet.
          </Text>
        )}
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('AddProfileForm')}
      >
        <Image
          source={require('../images/Plus.png')}
          style={{ width: 50, height: 50 }}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 90,
    backgroundColor: '#5B7CFA',
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 16,
    marginBottom: 8,
    color: '#5B7CFA',
    textAlign: 'center',
  },
});

export default AddProfileScreen;

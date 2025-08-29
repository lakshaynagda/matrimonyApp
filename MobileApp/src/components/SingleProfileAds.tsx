import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, Text, FlatList, ActivityIndicator } from 'react-native';
import axios from 'axios';
import ProfileCard from './ProfileCard';

type Props = {
  profiles: any[];
  onProfilePress: (profile: any) => void;
};

type DataWithAdsItem =
  | { type: 'profile'; data: any }
  | { type: 'ad'; id: string; imageUrl: string };

const SingleProfileAds: React.FC<Props> = ({ profiles, onProfilePress }) => {
  const [ads, setAds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const res = await axios.get('http://10.0.2.2:3000/api/ads/type/single');
        if (res.data.length > 0 && res.data[0].images) {
          setAds(res.data[0].images);
        }
      } catch (err) {
        console.error('Error fetching single ads:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAds();
  }, []);

  // Prepare data list (insert ad after every 5 profiles)
  const dataWithAds: DataWithAdsItem[] = [];
  let adIndex = 0;

  for (let i = 0; i < profiles.length; i++) {
    dataWithAds.push({ type: 'profile', data: profiles[i] });
    if ((i + 1) % 5 === 0 && ads.length > 0) {
      dataWithAds.push({
        type: 'ad',
        id: `ad-${adIndex}`,
        imageUrl: ads[adIndex % ads.length],
      });
      adIndex++;
    }
  }

  if (loading) {
    return <ActivityIndicator size="large" color="#3AB6FF" style={{ marginTop: 20 }} />;
  }

  return (
    <FlatList
      snapToInterval={180}
      decelerationRate="normal"
      data={dataWithAds}
      keyExtractor={(item, idx) =>
        item.type === 'profile'
          ? item.data.id?.toString() || item.data._id?.toString() || idx.toString()
          : item.id
      }
      renderItem={({ item }) => {
        if (item.type === 'profile') {
          const profile = item.data;
          return (
            <ProfileCard
              name={profile.fullName}
              age={profile.age}
              gender={profile.gender}
              zone={profile.zone}
              onPress={() => onProfilePress(profile)}
            />
          );
        } else if (item.type === 'ad') {
          return (
            <View style={styles.adContainer}>
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.adImage}
                resizeMode="cover"
              />
            </View>
          );
        }
        return null;
      }}
      ListEmptyComponent={
        <Text style={{ textAlign: 'center', color: '#888', marginTop: 20 }}>
          No profiles found.
        </Text>
      }
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  adContainer: {
    marginVertical: 16,
    alignItems: 'center',
  },
  adImage: {
    width: '90%',
    height: 150,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#3AB6FF',
  },
});

export default SingleProfileAds;



// import React from 'react';
// import { View, Image, StyleSheet, Text, FlatList } from 'react-native';
// import ProfileCard from './ProfileCard';

// const adsBetweenProfiles = [
//   { id: 'ad1', image: { uri: 'https://plus.unsplash.com/premium_photo-1664474619075-644dd191935f?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2V8ZW58MHx8MHx8fDA%3D' } },
//   { id: 'ad2', image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUPIfiGgUML8G3ZqsNLHfaCnZK3I5g4tJabQ&s' } },
//   { id: 'ad3', image: { uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGgF2jB8Ni3TCaExbN20__46pSvf1pQhBAXQ&s' } },
// ];

// type Props = {
//   profiles: any[];
//   onProfilePress: (profile: any) => void;
// };

// type DataWithAdsItem =
//   | { type: 'profile'; data: any }
//   | { type: 'ad'; id: string; image: { uri: string } };

// const SingleProfileAds: React.FC<Props> = ({ profiles, onProfilePress }) => {
//   const dataWithAds: DataWithAdsItem[] = [];
//   let adIndex = 0;
//   for (let i = 0; i < profiles.length; i++) {
//     dataWithAds.push({ type: 'profile', data: profiles[i] });
//     if ((i + 1) % 5 === 0 && adsBetweenProfiles.length > 0) {
//       dataWithAds.push({ type: 'ad', ...adsBetweenProfiles[adIndex % adsBetweenProfiles.length] });
//       adIndex++;
//     }
//   }

//   return (
//     <FlatList
//       snapToInterval={180} // height of one card+margin (adjust as needed)
//       decelerationRate="normal" // or try "normal" for slower
//       data={dataWithAds}
//       keyExtractor={(item, idx) =>
//         item.type === 'profile'
//           ? item.data.id?.toString() || item.data._id?.toString() || idx.toString()
//           : item.id?.toString() || `ad-${idx}`
//       }
//       renderItem={({ item }) => {
//         if (item.type === 'profile') {
//           const profile = item.data;
//           return (
//             <ProfileCard
//               name={profile.fullName}
//               age={profile.age}
//               gender={profile.gender}
//               zone={profile.zone}
//               onPress={() => onProfilePress(profile)}
//             />
//           );
//         } else if (item.type === 'ad') {
//           return (
//             <View style={styles.adContainer}>
//               <Image
//                 source={item.image}
//                 style={styles.adImage}
//                 resizeMode="cover"
//               />
//             </View>
//           );
//         }
//         return null;
//       }}
//       ListEmptyComponent={
//         <Text style={{ textAlign: 'center', color: '#888', marginTop: 20 }}>
//           No profiles found.
//         </Text>
//       }
//       contentContainerStyle={{ paddingBottom: 40 }}
//       showsVerticalScrollIndicator={false}
//     />
//   )
// };

// const styles = StyleSheet.create({
//   adContainer: {
//     marginVertical: 16,
//     alignItems: 'center',
//   },
//   adImage: {
//     width: '90%',
//     height: 150,
//     borderRadius: 16,
//     borderWidth: 2,
//     borderColor: '#3AB6FF',
//   },
// });

// export default SingleProfileAds;
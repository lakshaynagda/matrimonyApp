import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, Text, Dimensions, ActivityIndicator } from 'react-native';
import axios from 'axios';

const { width } = Dimensions.get('window');
const AD_SIZE = width * 0.85; // 85% of screen width

type AdType = {
  _id: string;
  imageUrl: string;
  sponsorName?: string;
  type: 'square';
};

const SquareAd: React.FC = () => {
  const [ad, setAd] = useState<AdType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchAd = async () => {
      try {
        const res = await axios.get('http://10.0.2.2:3000/api/ads/type/square');
        const adFromServer = res.data[0]; // get first ad (or rotate if needed)
        setAd(adFromServer);
      } catch (err) {
        console.error('Failed to fetch square ad:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAd();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#3AB6FF" style={{ marginTop: 20 }} />;
  }

  if (!ad) {
    return <Text style={{ textAlign: 'center', color: '#888', marginTop: 20 }}>No square ad available.</Text>;
  }

  return (
    <View style={styles.card}>
      <Image source={{ uri: ad.imageUrl }} style={styles.image} resizeMode="cover" />
      <View style={styles.textContainer}>
        <Text style={styles.sponsoredText}>
          Sponsored By {ad.sponsorName || 'Unknown'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: AD_SIZE,
    height: AD_SIZE,
    backgroundColor: '#fff',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    alignSelf: 'center',
    marginTop: 24,
  },
  image: {
    width: '90%',
    height: '75%',
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
  },
  textContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  sponsoredText: {
    fontSize: 20,
    color: '#3b3b3b',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default SquareAd;





// import React from 'react';
// import { View, Image, StyleSheet, Text, Dimensions } from 'react-native';

// const { width } = Dimensions.get('window');
// const AD_SIZE = width * 0.85; // 85% of screen width

// const SquareAd: React.FC = () => {
//     return (
//         <View style={styles.card}>
//             <Image
//                 source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGgF2jB8Ni3TCaExbN20__46pSvf1pQhBAXQ&s' }}
//                 style={styles.image}
//                 resizeMode="cover"
//             />
//             <View style={styles.textContainer}>
//                 <Text style={styles.sponsoredText}>Sponsored By XYZ</Text>
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     card: {
//         width: AD_SIZE,
//         height: AD_SIZE,
//         backgroundColor: '#fff',
//         borderRadius: 18,
//         alignItems: 'center',
//         justifyContent: 'center',
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.15,
//         shadowRadius: 6,
//         elevation: 4,
//         alignSelf: 'center',
//         marginTop: 24,
//     },
//     image: {
//         width: '90%',
//         height: '75%',
//         borderRadius: 16,
//         backgroundColor: '#f0f0f0',
//     },
//     textContainer: {
//         width: '100%',
//         alignItems: 'center',
//         marginTop: 20,
//     },
//     sponsoredText: {
//         fontSize: 20,
//         color: '#3b3b3b',
//         fontWeight: 'bold',
//         textAlign: 'center',

//     },
// });

// export default SquareAd;
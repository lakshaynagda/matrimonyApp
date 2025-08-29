import React, { useRef, useState, useEffect } from 'react';
import { View, Image, FlatList, StyleSheet, Dimensions, ActivityIndicator, Text } from 'react-native';
import axios from 'axios';

const { width } = Dimensions.get('window');

const AdsSliderRectangle = () => {
  const [images, setImages] = useState<string[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const flatListRef = useRef<FlatList<string>>(null);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const res = await axios.get('http://10.0.2.2:3000/api/ads/type/slider');
        if (res.data.length > 0 && res.data[0].images) {
          setImages(res.data[0].images);
        }
      } catch (err) {
        console.error('Failed to fetch slider ads:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAds();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = activeIndex + 1;
      if (nextIndex >= images.length) nextIndex = 0;
      setActiveIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 3000);

    return () => clearInterval(interval);
  }, [activeIndex, images]);

  const onMomentumScrollEnd = (event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = Math.round(event.nativeEvent.contentOffset.x / slideSize);
    setActiveIndex(index);
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#3AB6FF" style={{ marginTop: 20 }} />;
  }

  if (images.length === 0) {
    return <Text style={{ textAlign: 'center', color: '#888', marginTop: 20 }}>No slider ads available.</Text>;
  }

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={images}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.image} />
        )}
        onMomentumScrollEnd={onMomentumScrollEnd}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        snapToInterval={width}
        decelerationRate="fast"
      />
      <View style={styles.dotsContainer}>
        {images.map((_, idx) => (
          <View
            key={idx}
            style={[styles.dot, activeIndex === idx && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
    alignItems: 'center',
  },
  image: {
    width: width,
    height: 180,
    borderRadius: 20,
    borderWidth: 5,
    borderColor: '#fff',
    resizeMode: 'cover',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#bbb',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#3AB6FF',
    width: 12,
    height: 8,
    borderRadius: 4,
  },
});

export default AdsSliderRectangle;

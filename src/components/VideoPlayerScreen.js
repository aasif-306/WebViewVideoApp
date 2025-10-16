import { ResizeMode, Video } from 'expo-av';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function VideoPlayerScreen({ navigation }) {
  const [status, setStatus] = useState({});
  const [videoRef, setVideoRef] = useState(null);

  const HLS_URL = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';

  const playVideo = async () => {
    if (videoRef) {
      await videoRef.playAsync();
    }
  };

  const pauseVideo = async () => {
    if (videoRef) {
      await videoRef.pauseAsync();
    }
  };

  const toggleFullscreen = async () => {
    if (videoRef) {
      await videoRef.presentFullscreenPlayer();
    }
  };

  return (
    <View style={styles.container}>
      <Video
        ref={(ref) => setVideoRef(ref)}
        source={{ uri: HLS_URL }}
        rate={1.0}
        volume={1.0}
        isMuted={false}
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay={false}
        isLooping={false}
        onPlaybackStatusUpdate={setStatus}
        style={styles.video}
        useNativeControls={true}
      />
      
      <View style={styles.controls}>
        <Text style={styles.statusText}>
          Status: {status.isLoaded ? (status.isPlaying ? 'Playing' : 'Paused') : 'Loading...'}
        </Text>
        
        <Button title="Play" onPress={playVideo} color="#4CAF50" />
        <Button title="Pause" onPress={pauseVideo} color="#f44336" />
        <Button title="Fullscreen" onPress={toggleFullscreen} color="#2196F3" />
        <Button 
          title="Back to WebView" 
          onPress={() => navigation.goBack()} 
          color="#9C27B0" 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  video: {
    flex: 1,
    alignSelf: 'stretch',
  },
  controls: {
    padding: 20,
    backgroundColor: '#333',
    gap: 10,
  },
  statusText: {
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
});

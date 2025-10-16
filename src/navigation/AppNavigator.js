import { createNativeStackNavigator } from '@react-navigation/native-stack';
import VideoPlayerScreen from '../components/VideoPlayerScreen';
import WebViewScreen from '../components/WebViewScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
      <Stack.Navigator initialRouteName="WebView">
        <Stack.Screen 
          name="WebView" 
          component={WebViewScreen}
          options={{ title: 'WebView + Notifications' }}
        />
        <Stack.Screen 
          name="VideoPlayer" 
          component={VideoPlayerScreen}
          options={{ title: 'HLS Video Player' }}
        />
      </Stack.Navigator>
  );
}

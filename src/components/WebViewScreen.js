import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';
import { Alert, Button, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

// Notification handler setup
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
    }),
});

export default function WebViewScreen({ navigation }) {
    useEffect(() => {
        requestPermissions();
    }, []);

    const requestPermissions = async () => {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission needed', 'Notifications permission required!');
        }
    };

    const triggerNotification1 = () => {
        setTimeout(async () => {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: "First Notification! 📱",
                    body: 'Tap to navigate!',
                    data: { navigate: 'VideoPlayer' }
                },
                trigger: {
                    seconds: 3, // 3 seconds delay
                },
            });
        }, 3000);
    };

    const triggerNotification2 = () => {
        setTimeout(async () => {
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: "Second Notification! 🚀",
                    body: 'This is your second custom notification',
                    data: { navigate: 'VideoPlayer' },
                },
                trigger: {
                    seconds: 2, // 2 seconds delay
                },
            });
        }, 2000);
    };


    const onWebViewLoad = async () => {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: "Website Loaded! ✅",
                body: 'The webpage has finished loading',
            },
            trigger: {
                seconds: 1,
            },
        });
    };

    useEffect(() => {
        const subscription = Notifications.addNotificationResponseReceivedListener(response => {
            if (response.notification.request.content.data.navigate) {
                navigation.navigate('VideoPlayer');
            }
        });
        return () => subscription.remove();
    }, [navigation]);

    return (
        <View style={styles.container}>
            <WebView
                source={{ uri: 'https://expo.dev' }}
                style={styles.webview}
                onLoad={onWebViewLoad}
                startInLoadingState={true}
            />

            <View style={styles.buttonContainer}>
                <Button
                    title="Trigger Notification 1"
                    onPress={triggerNotification1}
                    color="#4CAF50"
                />
                <Button
                    title="Trigger Notification 2"
                    onPress={triggerNotification2}
                    color="#2196F3"
                />
                <Button
                    title="Go to Video Player"
                    onPress={() => navigation.navigate('VideoPlayer')}
                    color="#FF9800"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    webview: {
        flex: 1,
    },
    buttonContainer: {
        padding: 20,
        backgroundColor: '#f5f5f5',
        gap: 10,
    },
});

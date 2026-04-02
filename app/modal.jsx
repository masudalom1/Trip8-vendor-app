import { useAppStore } from '@/store';
import { StyleSheet, Text, View } from 'react-native';

export default function ModalScreen() {
    const { theme } = useAppStore();
    const isDark = theme === 'dark' || (theme === 'system' && true);

    return (
        <View style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
            <Text style={[styles.title, { color: isDark ? '#fff' : '#000' }]}>Modal</Text>
            <View style={[styles.separator, { backgroundColor: isDark ? '#333' : '#eee' }]} />
            <Text style={[styles.text, { color: isDark ? '#ccc' : '#666' }]}>This is a modal screen!</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    separator: {
        marginVertical: 30,
        height: 1,
        width: '80%',
    },
    text: {
        fontSize: 16,
    },
});

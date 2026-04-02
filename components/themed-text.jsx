import { useThemeColor } from '@/hooks/use-theme-color';
import { Text } from 'react-native';

export function ThemedText({ style, lightColor, darkColor, ...otherProps }) {
    const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

    return <Text style={[{ color }, style]} {...otherProps} />;
}

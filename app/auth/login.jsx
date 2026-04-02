
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';

import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuthStore } from '../../store/authStore';

export default function LoginScreen() {
  const router = useRouter();
  const { login, isLoading} = useAuthStore();


  /* ✅ STATES */
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  
  /* ✅ FONTS */
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  /* ✅ HELPERS */
  const validateEmail = useCallback(value => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  }, []);


  /* ✅ LOGIN HANDLER */
 const handleLogin = useCallback(async () => {
  Keyboard.dismiss();

  const trimmedEmail = email.trim();
  const trimmedPassword = password.trim();

  let newErrors = {};

  if (!trimmedEmail) {
    newErrors.email = 'Email is required';
  } else if (!validateEmail(trimmedEmail)) {
    newErrors.email = 'Please enter a valid email address';
  }

  if (!trimmedPassword) {
    newErrors.password = 'Password is required';
  }

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  setErrors({});

  const result = await login(trimmedEmail, trimmedPassword);

  if (result.success) {
    router.replace('/(tabs)');
  } else {
    Alert.alert('Login Failed', result.error);
  }
}, [email, password]);


  /* ✅ OTHER HANDLERS */
  const handleGoogleLogin = useCallback(() => {
    Alert.alert('Google Login', 'Google login will be implemented in the future');
  }, []);

  const handleSignup = useCallback(() => {
    router.push('/auth/signup');
  }, [router]);

  const handleForgotPassword = useCallback(() => {
    router.push('/auth/forgot-password');
  }, [router]);

  /* ✅ SAFE FONT LOADER */
  if (!fontsLoaded) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size='large' />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        bounces={false}
        keyboardShouldPersistTaps='handled'
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.appTitle}>TRIP8 MAKE IT EASY</Text>
          </View>

          {/* Sign In Title */}
          <View style={styles.signInHeader}>
            <Text style={styles.signInTitle}>Sign In</Text>
            <Text style={styles.signInSubtitle}>Fill the following to log into your account</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email</Text>

              <TextInput
                style={[
                  styles.input,
                  errors.email && styles.inputError,
                  focusedField === 'email' && styles.inputFocused,
                ]}
                placeholder='Enter your email'
                placeholderTextColor='#9CA3AF'
                value={email}
                onChangeText={value => {
                  setEmail(value);
                  if (errors.email) setErrors(prev => ({ ...prev, email: null }));
                }}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                keyboardType='email-address'
                autoCapitalize='none'
                autoCorrect={false}
                returnKeyType='next'
              />

              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>

              <TextInput
                style={[
                  styles.input,
                  styles.passwordInput,
                  errors.password && styles.inputError,
                  focusedField === 'password' && styles.inputFocused,
                ]}
                placeholder='Enter your password'
                placeholderTextColor='#9CA3AF'
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={value => {
                  setPassword(value);
                  if (errors.password) setErrors(prev => ({ ...prev, password: null }));
                }}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                returnKeyType='done'
                onSubmitEditing={handleLogin}
              />

              <TouchableOpacity
                style={styles.eyeButton}
                onPress={() => setShowPassword(!showPassword)}
                activeOpacity={0.7}
              >
                <Text style={styles.eyeIcon}>{showPassword ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>

              {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
            </View>

            {/* Sign In Button */}
            <TouchableOpacity
              style={[styles.loginButton, isLoading && styles.buttonDisabled]}
              onPress={handleLogin}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <ActivityIndicator color='#FFF' />
              ) : (
                <Text style={styles.loginButtonText}>Sign In</Text>
              )}
            </TouchableOpacity>

            {/* Forgot Password */}
            <TouchableOpacity
              style={styles.forgotButton}
              onPress={handleForgotPassword}
              activeOpacity={0.7}
            >
              <Text style={styles.forgotButtonText}>Forgot password??</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or Login with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Google Login */}
          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleLogin}
            activeOpacity={0.8}
          >
            <View style={styles.googleContent}>
              <Image
                source={{ uri: 'https://img.icons8.com/?size=96&id=17949&format=png' }}
                style={{ width: 20, height: 20, marginRight: 8 }}
                resizeMode='contain'
              />
              <Text style={styles.googleButtonText}>Google</Text>
            </View>
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Don’t have an account? </Text>

            <TouchableOpacity onPress={handleSignup}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/* ✅ STYLES (UNCHANGED – your design preserved) */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 0,
    marginTop: 100,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 50,
    fontFamily: 'Inter_600SemiBold',
    color: '#d3d3d3ff',
    letterSpacing: 1,
  },
  signInHeader: {
    marginBottom: 20,
  },
  signInTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#000',
  },
  signInSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
    fontFamily: 'Inter_600SemiBold',
  },
  form: {
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 24,
    position: 'relative',
  },
  label: {
    position: 'absolute',
    left: 16,
    top: -8,
    backgroundColor: '#FFF',
    paddingHorizontal: 6,
    color: '#6B7280',
    fontSize: 13,
    zIndex: 1,
    fontFamily: 'Inter_500Medium',
  },
  inputFocused: {
    borderColor: '#2563EB',
    borderWidth: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 18,
    paddingRight: 52,
    fontSize: 16,
    color: '#1F2937',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  passwordInput: {
    paddingRight: 48,
  },
  eyeButton: {
    position: 'absolute',
    right: 12,
    top: 14,
  },
  eyeIcon: {
    fontSize: 18,
  },
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    marginTop: 4,
    fontFamily: 'Inter_600SemiBold',
  },
  loginButton: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  forgotButton: {
    alignItems: 'flex-end',
  },
  forgotButtonText: {
    color: '#000',
    fontSize: 13,
    fontFamily: 'Inter_600SemiBold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#6B7280',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  googleButton: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingRight: 1,
  },
  googleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'nowrap',
  },
  googleButtonText: {
    color: '#374151',
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
    includeFontPadding: true,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 20,
  },
  signupText: {
    color: '#6B7280',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    marginRight: 5,
  },
  signupLink: {
    color: '#2563EB',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
});

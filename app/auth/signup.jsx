import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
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



export default function SignupScreen() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  const [referral, setReferral] = useState('');
  const [showReferralOptions, setShowReferralOptions] = useState(false);
  const [countryCode, setCountryCode] = useState('+91');
  const [showCodes, setShowCodes] = useState(false);
  const { register } = useAuthStore();


  const countryCodes = [
    { code: '+91', flag: '🇮🇳' },
    { code: '+1', flag: '🇺🇸' },
    { code: '+44', flag: '🇬🇧' },
    { code: '+61', flag: '🇦🇺' },
    { code: '+81', flag: '🇯🇵' },
  ];

  const referralOptions = ['Google', 'Friend/Family', 'Social Media', 'Advertisement', 'Other'];

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const router = useRouter();

  const validateEmail = email => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = phone => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone';
    }
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const result = await register(
        formData.name,
        formData.email,
        formData.phone,
        formData.password
      );

      if (result.success) {
        router.push({
          pathname: '/auth/verify-otp',
          params: { email: formData.email, type: 'signup', userDetails: JSON.stringify(formData) },
        });
      } else {
        Alert.alert('Error', result.error || 'Failed to send OTP');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    Alert.alert('Google Signup', 'Google signup will be implemented in the future');
  };

  const handleLogin = () => {
    router.push('/auth/login');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Create New Account</Text>
            <Text style={styles.subtitle}>Fill the following to create an account on Trip8</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Full Name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={[
                  styles.input,
                  errors.name && styles.inputError,
                  focusedField === 'name' && styles.inputFocused,
                ]}
                placeholder='Enter your full name'
                placeholderTextColor='#9CA3AF'
                value={formData.name}
                onChangeText={value => handleInputChange('name', value)}
                onFocus={() => setFocusedField('name')}
                onBlur={() => setFocusedField(null)}
                autoCapitalize='words'
                autoCorrect={false}
              />
              {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
            </View>

            {/* Phone Number */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Phone number</Text>

              <View style={styles.phoneWrapper}>
                {/* Country Code Selector */}
                <TouchableOpacity
                  style={styles.countryCodeBox}
                  onPress={() => setShowCodes(!showCodes)}
                >
                  <Text style={styles.flagText}>
                    {countryCodes.find(c => c.code === countryCode)?.flag}
                  </Text>
                  <Text style={styles.codeText}>{countryCode}</Text>
                  <Text style={styles.arrow}>▼</Text>
                </TouchableOpacity>

                {/* Phone Input */}
                <TextInput
                  style={styles.phoneInput}
                  placeholder='Enter phone number'
                  placeholderTextColor='#9CA3AF'
                  keyboardType='phone-pad'
                  value={formData.phone}
                  onChangeText={value => handleInputChange('phone', value)}
                />
              </View>

              {/* Country Code Dropdown */}
              {showCodes && (
                <View style={styles.dropdownOptions}>
                  {countryCodes.map((c, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.optionItem}
                      onPress={() => {
                        setCountryCode(c.code);
                        setShowCodes(false);
                      }}
                    >
                      <Text style={styles.optionText}>
                        {c.flag} {c.code}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            {/* Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email Address (optional)</Text>
              <TextInput
                style={[
                  styles.input,
                  errors.email && styles.inputError,
                  focusedField === 'email' && styles.inputFocused,
                ]}
                placeholder='Enter your email'
                placeholderTextColor='#9CA3AF'
                value={formData.email}
                onChangeText={value => handleInputChange('email', value)}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                keyboardType='email-address'
                autoCapitalize='none'
                autoCorrect={false}
              />
              {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
            </View>

            {/* Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={[
                  styles.input,
                  errors.password && styles.inputError,
                  focusedField === 'password' && styles.inputFocused,
                ]}
                placeholder='Enter password'
                placeholderTextColor='#9CA3AF'
                value={formData.password}
                secureTextEntry
                onChangeText={value => handleInputChange('password', value)}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                autoCapitalize='none'
                autoCorrect={false}
              />
              {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
            </View>

            {/* Confirm Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                style={[
                  styles.input,
                  errors.confirmPassword && styles.inputError,
                  focusedField === 'confirmPassword' && styles.inputFocused,
                ]}
                placeholder='Confirm password'
                placeholderTextColor='#9CA3AF'
                value={formData.confirmPassword}
                secureTextEntry
                onChangeText={value => handleInputChange('confirmPassword', value)}
                onFocus={() => setFocusedField('confirmPassword')}
                onBlur={() => setFocusedField(null)}
                autoCapitalize='none'
                autoCorrect={false}
              />
              {errors.confirmPassword && (
                <Text style={styles.errorText}>{errors.confirmPassword}</Text>
              )}
            </View>
            {/* How did you hear about us? */}
            <View style={styles.inputContainer}>
              <TouchableOpacity
                style={[styles.dropdownWrapper, focusedField === 'referral' && styles.inputFocused]}
                onPress={() => setShowReferralOptions(true)}
                onFocus={() => setFocusedField('referral')}
                onBlur={() => setFocusedField(null)}
              >
                <Text
                  style={{
                    color: referral ? '#111827' : '#9CA3AF',
                    fontFamily: 'Inter_500Medium',
                    fontSize: 16,
                  }}
                >
                  {referral || 'How did you hear about us?'}
                </Text>
              </TouchableOpacity>

              {/* Options Modal */}
              {showReferralOptions && (
                <View style={styles.dropdownOptions}>
                  {referralOptions.map((option, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.optionItem}
                      onPress={() => {
                        setReferral(option);
                        setShowReferralOptions(false);
                      }}
                    >
                      <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            {/* Signup Button */}
            <TouchableOpacity
              style={[styles.signupButton, isLoading && styles.buttonDisabled]}
              onPress={handleSignup}
              disabled={isLoading}
            >
              <Text style={styles.signupButtonText}>
                {isLoading ? 'Sending OTP...' : 'Sign Up'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or sign up with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Google Signup */}
          <TouchableOpacity style={styles.googleButton} onPress={handleGoogleSignup}>
            <View style={styles.googleContent}>
              <Image
                source={{
                  uri: 'https://img.icons8.com/?size=96&id=17949&format=png',
                }}
                style={styles.googleIcon}
                resizeMode='contain'
              />
              <Text style={styles.googleButtonText}>Google</Text>
            </View>
          </TouchableOpacity>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>I already have an account? </Text>
            <TouchableOpacity onPress={handleLogin}>
              <Text style={styles.loginLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    marginTop: 50,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    color: '#000',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
    position: 'relative',
  },
  label: {
    position: 'absolute',
    left: 16,
    top: -10,
    backgroundColor: '#FFF',
    paddingHorizontal: 6,
    color: '#6B7280',
    fontSize: 13,
    fontFamily: 'Inter_500Medium',
    zIndex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 18,
    fontSize: 16,
    color: '#1F2937',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
  },
  inputFocused: {
    borderColor: '#2563EB',
    borderWidth: 2,
  },
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 13,
    marginTop: 4,
    fontFamily: 'Inter_500Medium',
  },
  signupButton: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  signupButtonText: {
    color: '#FFF',
    fontSize: 16,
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
    fontFamily: 'Inter_500Medium',
  },
  googleButton: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  googleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  googleButtonText: {
    color: '#374151',
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    color: '#6B7280',
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
  },
  loginLink: {
    color: '#2563EB',
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  dropdownWrapper: {
    borderWidth: 0,
    borderColor: 'transparent',
    borderRadius: 8,
    padding: 16,
    marginTop: 5,
    backgroundColor: '#F3F4F6',
  },
  dropdownOptions: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  optionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  optionText: {
    color: '#111827',
  },
  phoneWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    marginTop: 5,
    backgroundColor: '#fff',
  },
  countryCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderRightWidth: 1,
    borderRightColor: '#E5E7EB',
  },
  flagText: {
    fontSize: 18,
    marginRight: 5,
  },
  codeText: {
    fontSize: 16,
    color: '#111827',
  },
  arrow: {
    marginLeft: 5,
    fontSize: 12,
    color: '#6B7280',
  },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#111827',
    height: 56,
  },
  dropdownOptions: {
    marginTop: 5,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#fff',
    fontFamily: 'Inter_600SemiBold',
  },
  optionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  optionText: {
    fontSize: 16,
    color: '#111827',
    fontFamily: 'Inter_600SemiBold',
  },
});

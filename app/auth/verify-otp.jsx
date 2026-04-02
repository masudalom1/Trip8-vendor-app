import OTPInput from '@/components/OTPInput';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function VerifyOTPScreen() {
  const [otp, setOtp] = useState('');
  const [generatedOTP, setGeneratedOTP] = useState('');   // ✅ NEW
  const [isLoading, setIsLoading] = useState(false);
  const [otpError, setOtpError] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const router = useRouter();
  const params = useLocalSearchParams();

  const { email, type, userDetails } = params;

  useEffect(() => {
    // ✅ Generate Random OTP
    const randomOTP = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOTP(randomOTP);

    console.log('Generated OTP:', randomOTP); 

    // Start resend timer
    const timer = setInterval(() => {
      setResendTimer(prev => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOTPChange = otpValue => {
    setOtp(otpValue);
    setOtpError(false);
  };

  const handleOTPComplete = async otpValue => {
    if (otpValue.length === 4) {
      await verifyOTPCode(otpValue);
    }
  };

  const verifyOTPCode = async otpValue => {
    setIsLoading(true);
    setOtpError(false);

    try {
      if (otpValue === generatedOTP) {     // ✅ FIXED
        router.replace('/');               // ✅ Success
      } else {
        setOtpError(true);
        Alert.alert('Invalid OTP', 'Please enter the correct OTP');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = () => {
    if (!canResend) return;

    // ✅ Generate New OTP on Resend
    const randomOTP = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOTP(randomOTP);

    setResendTimer(60);
    setCanResend(false);

    Alert.alert('Success', `New OTP: ${randomOTP}`);
  };

  const handleBack = () => {
    router.back();
  };

  const getScreenTitle = () => {
    switch (type) {
      case 'login':
        return 'Verify Login';
      case 'signup':
        return 'Verify Account';
      case 'forgot-password':
        return 'Verify Email';
      default:
        return 'Verify OTP';
    }
  };

  const getScreenSubtitle = () => {
    switch (type) {
      case 'login':
        return 'Enter the OTP sent to your email to complete login';
      case 'signup':
        return 'Enter the OTP sent to your email to verify your account';
      case 'forgot-password':
        return 'Enter the OTP sent to your email to reset your password';
      default:
        return 'Enter the OTP sent to your email';
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Ionicons name='arrow-back' size={24} color='#3B82F6' />
          </TouchableOpacity>

          <Text style={styles.title}>{getScreenTitle()}</Text>
          <Text style={styles.subtitle}>{getScreenSubtitle()}</Text>
          <Text style={styles.emailText}>Sent to: {email}</Text>

          {/* ✅ OTP DISPLAY (NO UX CHANGE) */}
          <Text style={styles.emailText}>OTP: {generatedOTP}</Text>
        </View>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          <OTPInput
            length={4}
            onOTPChange={handleOTPChange}
            onOTPComplete={handleOTPComplete}
            error={otpError}
          />
        </View>

        {/* Resend OTP */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive the code? </Text>
          {canResend ? (
            <TouchableOpacity onPress={handleResendOTP}>
              <Text style={styles.resendLink}>Resend OTP</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.timerText}>Resend in {resendTimer}s</Text>
          )}
        </View>

        {/* Verify Button */}
        <TouchableOpacity
          style={[styles.verifyButton, (otp.length !== 4 || isLoading) && styles.buttonDisabled]}
          onPress={() => verifyOTPCode(otp)}
          disabled={otp.length !== 4 || isLoading}
        >
          <Text style={styles.verifyButtonText}>
            {isLoading ? 'Verifying...' : 'Verify OTP'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 40,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 8,
    lineHeight: 24,
  },
  emailText: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  otpContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  resendText: {
    color: '#6B7280',
    fontSize: 14,
  },
  resendLink: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '600',
  },
  timerText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  verifyButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

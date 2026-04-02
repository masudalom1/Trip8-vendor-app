import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, StyleSheet, TextInput, View } from 'react-native';

const { width } = Dimensions.get('window');
const OTP_BOX_SIZE = (width - 80) / 4; // 4 boxes with margins

const OTPInput = ({ length = 4, onOTPChange, onOTPComplete, error = false }) => {
    const [otp, setOtp] = useState(Array(length).fill(''));
    const inputRefs = useRef([]);

    useEffect(() => {
        // Focus first input on mount
        if (inputRefs.current[0]) {
            inputRefs.current[0].focus();
        }
    }, []);

    const handleChange = (value, index) => {
        // Only allow single digit
        const newValue = value.replace(/[^0-9]/g, '');

        if (newValue.length <= 1) {
            const newOtp = [...otp];
            newOtp[index] = newValue;
            setOtp(newOtp);

            // Call onOTPChange with current OTP
            const otpString = newOtp.join('');
            onOTPChange(otpString);

            // Auto-focus next input
            if (newValue && index < length - 1) {
                inputRefs.current[index + 1]?.focus();
            }

            // Check if OTP is complete
            if (otpString.length === length) {
                onOTPComplete(otpString);
            }
        }
    };

    const handleKeyPress = (e, index) => {
        // Handle backspace
        if (e.nativeEvent.key === 'Backspace') {
            if (!otp[index] && index > 0) {
                // Move to previous input if current is empty
                inputRefs.current[index - 1]?.focus();
            } else {
                // Clear current input
                const newOtp = [...otp];
                newOtp[index] = '';
                setOtp(newOtp);
                onOTPChange(newOtp.join(''));
            }
        }
    };

    const handleFocus = (index) => {
        // Select all text when focusing
        inputRefs.current[index]?.setSelection(0, 1);
    };

    const handlePaste = (text) => {
        // Handle paste - extract only digits
        const digits = text.replace(/[^0-9]/g, '').slice(0, length);
        const newOtp = Array(length).fill('');

        for (let i = 0; i < digits.length; i++) {
            newOtp[i] = digits[i];
        }

        setOtp(newOtp);
        onOTPChange(digits);

        // Focus the next empty input or last input
        const nextIndex = Math.min(digits.length, length - 1);
        inputRefs.current[nextIndex]?.focus();

        if (digits.length === length) {
            onOTPComplete(digits);
        }
    };

    return (
        <View style={styles.container}>
            {Array.from({ length }, (_, index) => (
                <TextInput
                    key={index}
                    ref={(ref) => (inputRefs.current[index] = ref)}
                    style={[
                        styles.input,
                        error && styles.inputError,
                        otp[index] && styles.inputFilled,
                    ]}
                    value={otp[index]}
                    onChangeText={(value) => handleChange(value, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    onFocus={() => handleFocus(index)}
                    onTextInput={(e) => {
                        // Handle paste
                        if (e.nativeEvent.text && e.nativeEvent.text.length > 1) {
                            handlePaste(e.nativeEvent.text);
                        }
                    }}
                    keyboardType="numeric"
                    maxLength={1}
                    textAlign="center"
                    selectTextOnFocus
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 20,
    },
    input: {
        width: OTP_BOX_SIZE,
        height: OTP_BOX_SIZE,
        borderWidth: 2,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        fontSize: 24,
        fontWeight: '600',
        color: '#1F2937',
        backgroundColor: '#FFFFFF',
        textAlign: 'center',
    },
    inputFilled: {
        borderColor: '#3B82F6',
        backgroundColor: '#F3F4F6',
    },
    inputError: {
        borderColor: '#EF4444',
        backgroundColor: '#FEF2F2',
    },
});

export default OTPInput;

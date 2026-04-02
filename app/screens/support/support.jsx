import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Linking,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function SupportScreen() {
  const router = useRouter();
  const [message, setMessage] = useState('');

  const SUPPORT_PHONE = '+917896569006'; 
  const SUPPORT_EMAIL = 'hello@trip8.ai'; 

  const handleSubmit = () => {
    if (!message.trim()) {
      alert('Please describe your issue');
      return;
    }

    alert('Support request submitted ✅');
    setMessage('');
  };

  const handleCallSupport = () => {
    Linking.openURL(`tel:${SUPPORT_PHONE}`);
  };

  const handleEmailSupport = () => {
    Linking.openURL(`mailto:${SUPPORT_EMAIL}`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name='arrow-back' size={22} color='#111827' />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Support</Text>
          <Text style={styles.subtitle}>We're here to help you</Text>
        </View>

        {/* Contact Card */}
        <View style={styles.contactCard}>
          <Text style={styles.contactTitle}>Contact Support</Text>

          <View style={styles.contactRow}>
            <Ionicons name='call-outline' size={18} color='#3B82F6' />
            <Text style={styles.contactText}>{SUPPORT_PHONE}</Text>
          </View>

          <View style={styles.contactRow}>
            <Ionicons name='mail-outline' size={18} color='#3B82F6' />
            <Text style={styles.contactText}>{SUPPORT_EMAIL}</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionButton} onPress={handleCallSupport}>
            <Ionicons name='call' size={18} color='#FFFFFF' />
            <Text style={styles.actionText}>Call Now</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButtonOutline} onPress={handleEmailSupport}>
            <Ionicons name='mail' size={18} color='#3B82F6' />
            <Text style={styles.actionTextOutline}>Email</Text>
          </TouchableOpacity>
        </View>

        {/* Message Box */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Describe Your Issue</Text>

          <TextInput
            style={styles.textArea}
            placeholder='Explain your problem...'
            placeholderTextColor='#9CA3AF'
            multiline
            numberOfLines={5}
            value={message}
            onChangeText={setMessage}
            textAlignVertical='top'
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit Request</Text>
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
    paddingTop: 80,
  },

  /* ✅ BACK BUTTON */

  backButton: {
    position: 'absolute',
    top: 50,
    left: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backText: {
    marginLeft: 6,
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },

  /* ✅ HEADER */

  header: {
    marginBottom: 28,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginTop: 6,
  },

  /* ✅ CONTACT CARD */

  contactCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#EEF2F7',
  },

  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },

  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },

  contactText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#374151',
  },

  /* ✅ ACTION BUTTONS */

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },

  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
  },

  actionText: {
    color: '#FFFFFF',
    marginLeft: 6,
    fontWeight: '600',
  },

  actionButtonOutline: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
  },

  actionTextOutline: {
    color: '#3B82F6',
    marginLeft: 6,
    fontWeight: '600',
  },

  /* ✅ INPUT */

  inputContainer: {
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 10,
  },

  textArea: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#111827',
    minHeight: 120,
  },

  /* ✅ SUBMIT BUTTON */

  submitButton: {
    backgroundColor: '#111827',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },

  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

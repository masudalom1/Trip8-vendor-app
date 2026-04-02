import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuthStore } from '../../../store/authStore';

export default function FeedbackScreen() {
  const router = useRouter();
  const { user, token } = useAuthStore();

  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (rating === 0) {
      alert('Please select a rating');
      return;
    }

    if (!feedback.trim()) {
      alert('Please write your feedback');
      return;
    }

    // ✅ CRITICAL SAFETY CHECK
    if (!token) {
      alert('Session expired. Please login again.');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch('https://trip-8-backend.vercel.app/api/profile/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: feedback,
          rating: rating,
        }),
      });

      // ✅ SAFE JSON PARSE
      const text = await response.text();
      const data = JSON.parse(text);

      if (response.ok && data.success) {
        alert('Feedback submitted ✅');

        setRating(0);
        setFeedback('');
      } else {
        alert(data.message || 'Something went wrong');
      }
    } catch (error) {
      console.log('Feedback Error:', error);
      alert('Network Error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace('/(tabs)/profile');
  }
}}>
        <Ionicons name='arrow-back' size={22} color='#111827' />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Feedback</Text>
          <Text style={styles.subtitle}>Share your experience with us</Text>
        </View>

        {/* Rating */}
        <View style={styles.ratingContainer}>
          <Text style={styles.label}>Rate Your Experience</Text>
          <StarRating rating={rating} setRating={setRating} />
        </View>

        {/* Feedback Input */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Your Feedback</Text>

          <TextInput
            style={styles.textArea}
            placeholder='Tell us what you liked or what we can improve...'
            placeholderTextColor='#9CA3AF'
            multiline
            value={feedback}
            onChangeText={setFeedback}
            textAlignVertical='top'
          />
        </View>

        {/* Submit */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>{loading ? 'Submitting...' : 'Submit Feedback'}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

function StarRating({ rating, setRating }) {
  return (
    <View style={styles.starRow}>
      {[1, 2, 3, 4, 5].map(star => (
        <TouchableOpacity key={star} onPress={() => setRating(star)}>
          <Ionicons
            name={star <= rating ? 'star' : 'star-outline'}
            size={34}
            color={star <= rating ? '#F59E0B' : '#D1D5DB'}
            style={styles.star}
          />
        </TouchableOpacity>
      ))}
    </View>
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

  header: {
    marginBottom: 30,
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

  ratingContainer: {
    marginBottom: 28,
  },

  starRow: {
    flexDirection: 'row',
    marginTop: 10,
  },

  star: {
    marginRight: 6,
  },

  inputContainer: {
    marginBottom: 28,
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
    minHeight: 140,
  },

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

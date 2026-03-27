import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.greeting}>Good morning 💜</Text>
      <Text style={styles.subgreeting}>Welcome back to Lavender</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>✨ Daily Affirmation</Text>
        <Text style={styles.cardText}>You deserve to take up space, exactly as you are.</Text>
      </View>

      <Text style={styles.sectionTitle}>Communities</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <TouchableOpacity style={styles.community}>
          <Text style={styles.communityText}>🌸 Nairobi</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.community}>
          <Text style={styles.communityText}>🎨 Creatives</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.community}>
          <Text style={styles.communityText}>💪 Wellness</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.community}>
          <Text style={styles.communityText}>📚 Book Club</Text>
        </TouchableOpacity>
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2D1B69',
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#E8D5FF',
    marginBottom: 4,
  },
  subgreeting: {
    fontSize: 14,
    color: '#9B7EC8',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#3D2480',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 14,
    color: '#C4A8FF',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 18,
    color: '#E8D5FF',
    lineHeight: 26,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E8D5FF',
    marginBottom: 12,
  },
  community: {
    backgroundColor: '#4A2F9A',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginRight: 10,
  },
  communityText: {
    color: '#E8D5FF',
    fontSize: 14,
  },
});
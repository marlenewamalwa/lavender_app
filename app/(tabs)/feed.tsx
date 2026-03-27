import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';

export default function FeedScreen() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://lavender.co.ke/api/posts.php')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#E8D5FF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Feed 💜</Text>
      {posts.map((post: any) => (
        <View key={post.id} style={styles.post}>
          <Text style={styles.content}>{post.content}</Text>
          <Text style={styles.time}>{post.created_at}</Text>
        </View>
      ))}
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
  centered: {
    flex: 1,
    backgroundColor: '#2D1B69',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E8D5FF',
    marginBottom: 20,
  },
  post: {
    backgroundColor: '#3D2480',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  content: {
    color: '#D4B8FF',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 8,
  },
  time: {
    color: '#7B5EA7',
    fontSize: 12,
  },
});
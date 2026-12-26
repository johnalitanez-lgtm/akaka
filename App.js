// App.js
// Activity 5: Fetching External Data (Single-Screen Exercise)
// Fetches a list of posts from the free JSONPlaceholder REST API
// and displays them on one screen.

import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

// Public API endpoint. "_limit=10" keeps the response small so the
// list is quick to load and easy to read on a single screen.
const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=10';

export default function App() {
  // State 1: the data returned by the API. Starts as an empty array so
  // .map() is always safe to call, even before the fetch finishes.
  const [posts, setPosts] = useState([]);

  // State 2: loading flag. Starts true because the fetch begins as soon
  // as the component mounts, so the first render should show "Loading...".
  const [loading, setLoading] = useState(true);

  // State 3 (extra): error message, so the user sees a helpful message
  // instead of a blank screen if the request fails.
  const [error, setError] = useState(null);

  // The empty dependency array [] tells React to run this effect only
  // once, right after the first render (i.e., when the component mounts).
  // Without it, the effect would re-run on every render and loop forever,
  // because setting state causes a re-render.
  useEffect(() => {
    // useEffect callbacks can't be async directly (they must return
    // nothing or a cleanup function), so we define an async function
    // inside the effect and call it immediately.
    const fetchPosts = async () => {
      try {
        // fetch() defaults to a GET request, which is all we need here.
        const response = await fetch(API_URL);

        // fetch() only rejects on network failure, not on HTTP errors
        // like 404 or 500. Checking response.ok lets us catch those too.
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        // Parse the response body from JSON text into a JS array.
        const json = await response.json();
        setPosts(json);
      } catch (err) {
        // Handles both network errors and the error thrown above.
        setError(err.message);
      } finally {
        // Runs whether the request succeeded or failed, so the loading
        // message never gets stuck on screen.
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Show a loading message while we wait for the network response.
  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Loading...</Text>
      </View>
    );
  }

  // Show the error message if the request failed.
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>Error: {error}</Text>
      </View>
    );
  }

  // Render the fetched data. ScrollView is used so all 10 posts are
  // reachable on smaller screens. The "key" prop (post.id) helps React
  // track each list item efficiently.
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Posts</Text>
      {posts.map((post) => (
        <View key={post.id} style={styles.card}>
          <Text style={styles.postTitle}>{post.title}</Text>
          <Text>{post.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

// Minimal styling only; the assignment focuses on fetching, not design.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginTop: 40, // keeps content below the status bar
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  message: {
    fontSize: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  card: {
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
  },
  postTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
});

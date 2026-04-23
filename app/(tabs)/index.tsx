import { StyleSheet, Text, View, StatusBar } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      
      <View style={styles.badge}>
        <Text style={styles.badgeText}>GIT ASSIGNMENT 2</Text>
      </View>

      <Text style={styles.name}>Peter</Text>
      <Text style={styles.firstname}>Moradeyo</Text>
      
      <View style={styles.divider} />
      
      <Text style={styles.course}>Introduction to Mobile Development</Text>
      <Text style={styles.stack}>Built with React Native & Expo</Text>

      <View style={styles.footer}>
        <Text style={styles.footerText}>2025 / 2026</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  badge: {
    borderWidth: 1,
    borderColor: '#ffffff30',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 40,
  },
  badgeText: {
    color: '#888',
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '600',
  },
  name: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: -1,
    textTransform: 'uppercase',
  },
  firstname: {
    color: '#555',
    fontSize: 32,
    fontWeight: '300',
    letterSpacing: 6,
    textTransform: 'uppercase',
    marginTop: 4,
  },
  divider: {
    width: 40,
    height: 2,
    backgroundColor: '#ffffff20',
    marginVertical: 28,
  },
  course: {
    color: '#666',
    fontSize: 13,
    letterSpacing: 1,
    textAlign: 'center',
  },
  stack: {
    color: '#444',
    fontSize: 11,
    letterSpacing: 2,
    marginTop: 8,
    textAlign: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 48,
  },
  footerText: {
    color: '#333',
    fontSize: 11,
    letterSpacing: 4,
  },
});
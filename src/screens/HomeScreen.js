import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App({navigation}) {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <TouchableOpacity onPress={() => navigation.navigate('Add Moment')}>
      <View style={styles.button}>
        <Text style={styles.text}>
        +
        </Text>
      </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F3E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 60,
    height: 60,
    backgroundColor: '#FF6584', 
    borderRadius: 30, 
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute', 
    bottom: -400, 
    right: -190, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5, 
  },
  text: {
    color: '#FFF', 
    fontSize: 24,
    fontWeight: 'bold',
  },
});











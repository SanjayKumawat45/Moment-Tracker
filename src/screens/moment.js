import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Title } from 'react-native-paper'

const moment = () => {
  return (
    <SafeAreaView style={styles.container}> 
      <View style={styles.title}>
        <Text>
          Title
        </Text>
        </View>
    </SafeAreaView>
  )
}

export default moment

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F3E9',

  },
  title:{
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E2E2E',
    marginTop: 100,
  }
})

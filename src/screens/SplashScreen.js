import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'

const SplashScreen = () => {

    const navigation = useNavigation();

    useEffect(() => {
        setTimeout(()=> {
            navigation.replace('HomeScreen')
        }, 2000);
    })

  return (
    <View style={styles.container}>
      <Text style={styles.txt}>Welcome!</Text>
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff00',
    alignItems: 'center',
    justifyContent: 'center'
  },
  txt: {
    fontSize: 40,
    fontWeight: '500'
  }
})
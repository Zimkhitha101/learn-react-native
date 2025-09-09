import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import UserAvater from '../components/UserAvater'
import BackButton from '../components/BackButton'
import { s } from 'react-native-size-matters'

const ContactUsScreen = () => {
  return (
    <View style={styles.header}>
      <UserAvater />
      <BackButton />
    </View>

  )
}

export default ContactUsScreen

const styles = StyleSheet.create({
    header : {
        flexDirection : 'row',
        alignItems : 'center',
        justifyContent : 'space-between',
        padding : s(16),
        backgroundColor : '#fff',
    }
})
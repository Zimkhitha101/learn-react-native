import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import FoodLogo from '../assets/FoodLogo'
import SunImage from '../assets/SunImage'

const IntroScreen = () => {
  return (
    <View style = {styles.container}>
     <FoodLogo/>
     <SunImage style={styles.sunImage}/>
    </View>
  )
}

export default IntroScreen

const styles = StyleSheet.create({
    container :{
        flex : 1,
        backgroundColor : '#fff',
        alignItems : 'center',
        justifyContent : 'center',
    },
    sunImage : {
        position : 'absolute',
        right : 0,
        bottom : 0,
    }
})

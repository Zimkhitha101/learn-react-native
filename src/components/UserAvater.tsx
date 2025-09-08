import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import {s} from 'react-native-size-matters'

const UserAvater = () => {
  return (
   <Image 
   source={{uri:"https://cdn.theatlantic.com/thumbor/J93FXmgZPJbY5FNh1FHuqgcVLQU=/1050x0:3750x2700/1080x1080/media/img/mt/2023/09/garfield_3/original.jpg"}}
    style={styles.avater}
    /> 
 )
}

export default UserAvater

const styles = StyleSheet.create({
    avater : {
        width : s(32),
        height : s(32),
        borderRadius : s(16),
    }
})
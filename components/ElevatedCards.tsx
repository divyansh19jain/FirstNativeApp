import { Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function ElevatedCards() {
  return (
    <View>
      <Text style={styles.headingText}>ElevatedCards</Text>
      <ScrollView horizontal={true} style={styles.container}>
        <View style={[styles.card, styles.cardElevated]}>
            <Text>Tap</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
            <Image
                                source={{
                                    uri: 'https://imgs.search.brave.com/KXVoSb4kxQLtYV7eGtUce9iM-g5cxqU8T7mC4n7yBBY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC9aaUJ2a1dQ/LmpwZw'
                                }}
                                style={styles.cardImage}
                            />
        </View>
        <View style={[styles.card, styles.cardElevated]}>
            <Text>to</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
            <Text>scrole</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
            <Text>more</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
            <Text>Tap</Text>
        </View>
        <View style={[styles.card, styles.cardElevated]}>
            <Text>ok</Text>
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({

    headingText: {
        fontSize: 24,
        fontWeight: 'bold',
        paddingHorizontal: 8
    },container: {
        padding : 8

    },card:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        height:100,
        width:100,
        borderRadius:4,
        margin:8
    },cardElevated:{
        backgroundColor:'#50DBB4',
        elevation:4
    },cardImage: {
        height: 100,
        width: 100
    }

})
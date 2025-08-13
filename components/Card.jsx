import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Card() {
    return (
        <View>
            <Text style={styles.headingText}>Card</Text>
            <View style={styles.container}>
                <View style={[styles.card,styles.cardOne]}>
                    <Text>Red</Text>
                </View>
                <View style={[styles.card,styles.cardTwo]}>
                    <Text>Blue</Text>
                </View>
                <View style={[styles.card,styles.cardThree]}>
                    <Text>Blue</Text>
                </View>
                <View style={[styles.card,styles.cardTwo]}>
                    <Text>Blue</Text>
                </View>
            </View> 
        </View>
    )
}

const styles = StyleSheet.create({
    headingText: {
        fontSize: 24,
        fontWeight: 'bold',
        paddingHorizontal: 8
    },
    card:{
        
        justifyContent:'center',
        alignItems:'center',
        flex:1,
        height: 100,
        width: 100,
        borderRadius: 4,
        margin: 8
    },
    container:{
        flex:1,
        flexDirection:'row',
        padding: 8
    },
    cardOne:{
        backgroundColor:'#EF5354'
    }, 
    cardTwo:{
        backgroundColor:'#5DA3FA'
    },
    cardThree:{
        backgroundColor:'#50DBB4'
    }

})
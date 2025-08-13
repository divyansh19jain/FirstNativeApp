import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function FancyCards() {
    return (
        <View>
            <Text style={styles.headingText}>FancyCards</Text>
            <View style={[styles.card, styles.cardElevated]}>
                <Image
                    source={{
                        uri: 'https://imgs.search.brave.com/u8lim6lgMgF3u3w9bMtrhf9CU6Xlzs_LRadaZNa48kk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvOTA0/NjIwOTIwL3ZlY3Rv/ci9zb2xhci1zeXN0/ZW0tcGxhbnRldHMt/YW5kLXRlY2hub2xv/Z3ktaW4tdW5pdmVy/c2UtaWxsdXN0cmF0/aW9uLXZlY3Rvci1k/ZXNpZ24uanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPTl4Zm5Q/cGJZSEpzbVhsV1FW/UEJJNnhaXzFnRC1Q/VFY4VWRlTXJjNVpI/XzQ9'
                    }}
                    style={styles.cardImage}
                />
                <View style={styles.cardBody}>
                    <Text style={styles.cardHeading}>Solar System</Text>
                    <Text style={styles.cardLabel}>Milky Way</Text>
                    <Text style={styles.cardDescription}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, corporis nostrum rem tenetur itaque odit tempora amet aliquam, minus, minima saepe ad earum laborum. Accusamus esse quidem praesentium pariatur tempora.</Text>
                    <Text style={styles.cardFooter}>Solar System</Text>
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
    }, card: {
        height:360,
        width:350,
        borderRadius:6,
        marginHorizontal:5,
        marginVertical:12
    }, cardElevated: {
        backgroundColor:'#50DBB4',
        elevation: 3
    }
    ,cardImage: {
        height: 200,
        borderTopLeftRadius:6,
        borderTopRightRadius:6,
        marginBottom:8
       
    }, cardBody:{


    },cardHeading:{
        color:'#000000',
        fontWeight:'bold',
        fontSize:16
        ,marginBottom:4
    },cardLabel:{
        fontSize:16,
        marginBottom:4
    },cardDescription:{
        fontSize:12
        ,marginBottom:12,
        marginTop:6
    },cardFooter:{

    }
})
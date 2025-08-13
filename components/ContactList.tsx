import { ScrollView, StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

export default function ContactList() {
    const contacts = [
        {
            uid: '1',
            name: 'Divyansh Jain',
            status: 'Simply Lovely',
            imageURL: 'https://imgs.search.brave.com/JDZl01RIkCSU9_z3sVRhMwlycSEPVgHZKDZE7Y-SjSk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzhlLzIx/LzI5LzhlMjEyOWY0/NDgwNGRiNjUzMTZl/ZDNkYjkyY2Y4NTUy/LmpwZw'
        },
        {
            uid: '2',
            name: 'Govind Sharma',
            status: 'Available',
            imageURL: 'https://imgs.search.brave.com/eJ82Bg837JcFWLz5cAj25a29d9_IEIDw7QqdFy-1JoQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy84/LzgwL0xlb25hcmRv/X0RpQ2FwcmlvXzIw/MDIuanBn'
        },
        {
            uid: '3',
            name: 'Seema Jain',
            status: 'qwertyu',
            imageURL: 'https://imgs.search.brave.com/5iabFhaNL__1hVyks0m0UPZMnzryB0BnMCxkJCGslhw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvZW1t/YS1zdG9uZS1pbi1w/aW5rLXRvcC1oYWJy/eGRvcjNmaTM4MXJk/LmpwZw'
        },
        {
            uid: '4',
            name: 'Mohd Arham',
            status: 'I am Gay',
            imageURL: 'https://imgs.search.brave.com/tbjNC4wlbHCSJBcLiJz7I-Ooq-k8yAm8IPx3Cj6z7Gg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMxLm1vdmlld2Vi/aW1hZ2VzLmNvbS93/b3JkcHJlc3Mvd3At/Y29udGVudC91cGxv/YWRzLzIwMjQvMDIv/amltLWNhcnJleS1h/cy10cnVtYW4taW4t/dGhlLXRydW1hbi1z/aG93LmpwZw'
        },
        {
            uid: '5',
            name: 'Shekhar ',
            status: 'I am Going',
            imageURL: 'https://imgs.search.brave.com/_UIbMa3Ru30XaAxxiz3Y5BL7nWufQGINicnnG9BAkx8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvcm9u/bmllLWNvbGVtYW4t/cmgyYmY4YWcxdHN5/YzVzYS5qcGc'
        }
    ];


    return (
        <View>
            <Text style={styles.headingText}>ContactList</Text>
            <ScrollView style={styles.container}
                scrollEnabled={false}>
                {contacts.map(({ uid, name, status, imageURL }) => (
                    <View key={uid} style={styles.userCard}>
                        <Image
                            source={{ uri: imageURL }}
                            style={styles.userImage}
                        />
                        <View>
                            <Text style={styles.userName}>{name}</Text>
                            <Text style={styles.userStatus}>{status}</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    headingText: {
        fontSize: 24,
        fontWeight: 'bold',
        paddingHorizontal: 8
    },
    container: {
        paddingHorizontal: 16,
        marginBottom: 4,
        padding: 6
    }, userName: {
        fontSize: 16,
        fontWeight: '600',

    }, userStatus: {

    }, userCard: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
        backgroundColor: '#50DBB4',
        borderRadius: 8,
        padding: 4
    }, userImage: {
        height: 60,
        width: 60,
        borderRadius: 60 / 2,
        marginRight: 14
    }

})
import { View, Text, SafeAreaView, ScrollView } from 'react-native'
import React from 'react'
import Card from './components/Card'
import ElevatedCards from './components/ElevatedCards'
import FancyCards from './components/FancyCards'
import ContactList from './components/ContactList'

const App = () => {
  return (
    <SafeAreaView>
      <ScrollView>
        <Card />
        <ElevatedCards />
        <ContactList />
        <FancyCards />
      </ScrollView>
    </SafeAreaView>
  )
}
export default App
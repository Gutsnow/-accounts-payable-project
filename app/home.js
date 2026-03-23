
import {Text , StyleSheet, View } from "react-native";

import Header from '../components/Header';

export default function Home({ navigation }) {
  return (
    <View style={styles.main}>
      <Header />

      <Text style={{fontSize : 20}}>olá mundo</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  main : {
    flex : 1
  }
})


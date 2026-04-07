
import { StyleSheet, View } from "react-native";

import Header from '../components/Header';

export default function Home({ navigation }) {
  return (
    <View style={styles.main}>
    
        <Header/>

    </View>
  );
}

const styles = StyleSheet.create({
  main : {
    flex : 1
  },
  
})


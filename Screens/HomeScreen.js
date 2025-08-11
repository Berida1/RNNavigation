import {View, Text, StyleSheet, Button} from "react-native";
import AboutScreen from "./AboutScreen";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen({navigation, route}){
    // const navigation = useNavigation();
    // const {take} = route.params ||{};
    return(
        <View style={styles.container}>
            <Text style={styles.text}>Home Screen</Text>
            <Text style={styles.text}>{route.params?.take}</Text>
            <Button 
            title="Go the about"
            onPress={()=> navigation.navigate("About", {name: "Olutabo toluse"})}
            />
        </View>
    )
}


const styles= StyleSheet.create({
    container:{
        flex: 1,
        alignItems:"center",
        justifyContent:"center"
    },
    text:{
        fontSize:24,
        fontWeight:"bold",
        marginBottom: 16
    }
})
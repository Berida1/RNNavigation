import {View, Text, StyleSheet, Button} from "react-native";
import { useLayoutEffect } from "react";

export default function AboutScreen({route, navigation}){
    const {name} =route.params;
    useLayoutEffect(() =>{
      navigation.setOptions({
        title:name

    })
    }, [name, navigation]);
    return(
        <View style={styles.container}>
            <Text style={styles.text}>About {name}</Text>
            <Button
            title="🏠 update the name above"
            // onPress={()=> navigation.navigate("About", {name :"me me me"})}/>
            onPress={()=> navigation.setParams({name: "me me me"})}/>
            <Button 
            title="Home page "
            onPress={()=> navigation.navigate("Home", 
                {take:"going home now"})}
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
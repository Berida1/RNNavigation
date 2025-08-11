import { View, Text, StyleSheet, Settings } from "react-native";

const SettingsScreen = () =>{
    return(
        <View style ={Styles.container}>
            <Text style={styles.Text}>
                Dashboard
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    text:{
        fontSize: 24,
        fontWeight: "bold"

    }
})

export default SettingsScreen;
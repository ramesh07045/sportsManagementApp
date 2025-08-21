import React, { useState } from "react";
import { FlatList, Image, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { appColors, appFonts } from "../common/appColors";
import { Icon } from "@rneui/base";
import * as Animatable from 'react-native-animatable'

const Profile = () => {

    const [profileList, setProfileList] = useState([
        { label: "Edit profile", icon: "user-edit", iconType: "font-awesome-5" },
        { label: "change password", icon: "password", iconType: "material-icons" },
        { label: "Notification Settings", icon: "notifications-circle-sharp", iconType: "ionicon" },
        { label: "Performance Reports", icon: "pied-piper-alt", iconType: "font-awesome" },
        { label: "Support & Help", icon: "support-agent", iconType: "material-icons" },
        { label: "Logout", icon: "logout", iconType: "material-icons" },
        { label: "Delete My Account", icon: "delete-circle", iconType: "material-community" },
    ])

    const RenderItem = ({ item, index }) => {
        return (
            <Animatable.View

                animation="slideInRight" // Change to "slideInRight", "bounceIn", etc.
                delay={index * 150} // Adds a cascading effect
                duration={600}
                useNativeDriver
                style={profileStyle.cardStyle}
            >
                <Icon name={item?.icon} type={item?.iconType} size={26} color={appColors.lightPink} />
                <Text style={profileStyle.listText}>{item?.label}</Text>
            </Animatable.View>
        )
    }

    return (
        <View style={profileStyle.container}>
            <StatusBar backgroundColor={appColors.primary} />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={profileStyle.headerContainer}>
                    <View style={profileStyle.imageContainer}>
                        <Image source={require('../assets/images/menLogo.png')} style={{ width: 80, height: 80, zIndex: -10 }} />
                    </View>
                    <View style={profileStyle.nameContainer}>
                        <Text style={profileStyle.userName}>Ramesh k</Text>
                    </View>
                </View>
                <View style={profileStyle.bodyContainer}>
                    <FlatList
                        data={profileList}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={RenderItem}
                    />
                </View>
            </ScrollView>

        </View>
    )
}

export default Profile

const profileStyle = StyleSheet.create({
    container: {
        flex: 1, backgroundColor: appColors.primary
    },
    headerContainer: {
        alignItems: "center",
        justifyContent: "center",
        marginTop: 30,
        padding: 10
    },
    imageContainer: {
        borderRadius: 100,
        borderWidth: 10,
        borderColor: appColors.secondary,
        zIndex: 1,
        padding: 15
    },
    nameContainer: {
        backgroundColor: appColors.light,
        padding: 5,
        paddingHorizontal: 40,
        borderRadius: 15,
        bottom: 25,
        zIndex: 10
    },
    userName: {
        color: appColors.primary,
        fontFamily: appFonts.bold,
        fontSize: 18
    },
    bodyContainer: {
        padding: 10
    },
    cardStyle: {
        backgroundColor: appColors.light,
        margin: 10,
        padding: 30,
        elevation: 10,
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
    },
    listText: {
        color: appColors.primary,
        fontFamily: appFonts.bold,
        fontSize: 18,
        marginLeft: 22,
        textAlign: 'center'
    }
})
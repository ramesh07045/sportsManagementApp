import React, { useState } from "react";
import { FlatList, Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { appColors, appFonts } from "../common/appColors";
import { Divider, Icon } from "@rneui/base";
import { useNavigation } from "@react-navigation/native";

const GameList = () => {

    const navigation = useNavigation()
    const [gameList, setGameList] = useState([
        {
            name: "2048",
            image: require("../assets/images/2048.png"),
            Content: "Ranaldo is Joined totally 6 memeber hurry up",
            matchDate: "12-03-2025",
            navigate: "Game2048"
        },
        {
            name: "Chess",
            navigate: "Chess",
            image: require("../assets/images/chessBoard.jpg"),
        }
    ])

    const RenderItem = ({ item, index }) => {
        return (
            <TouchableOpacity
                onPress={() => {
                    navigation.navigate(item?.navigate)
                }}
                key={index}
                style={gameListStyle.cardContainer}
            >
                <Image source={item?.image} style={{ width: 100, height: 100 }} />
                <View style={gameListStyle.cardListContent}>
                    <Text style={gameListStyle.gameName}>{item?.name}</Text>
                </View>
            </TouchableOpacity>
        )
    }
    return (
        <View style={gameListStyle.container}>
            <StatusBar backgroundColor={appColors.primary} />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={gameListStyle.headerContainer}>
                    <TouchableOpacity
                        onPress={() => {
                            navigation.goBack()
                        }}
                    >
                        <Icon name="chevron-back" type="ionicon" size={30} color={appColors.light} />
                    </TouchableOpacity>
                    <Text style={gameListStyle.headerText}>Games</Text>
                    <TouchableOpacity>
                        <Icon name="filter-sharp" type="ionicon" size={30} color={appColors.light} />
                    </TouchableOpacity>
                </View>
                <Divider />
                <View style={gameListStyle.bodyContainer}>
                    <FlatList
                        data={gameList}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={RenderItem}
                    />
                </View>
            </ScrollView>
        </View>
    )
}

export default GameList

const gameListStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appColors.primary
    },
    headerContainer: {
        flexDirection: "row",
        padding: 15,
        alignItems: "center",
        justifyContent: 'space-between'
    },
    headerText: {
        color: appColors.light,
        fontFamily: appFonts.bold,
        fontSize: 20
    },
    bodyContainer: {
        padding: 10
    },
    cardContainer: {
        backgroundColor: appColors.light,
        flexDirection: "row",
        padding: 10,
        margin: 10,
        borderRadius: 10,
        elevation: 10
    },
    cardListContent: {
        marginHorizontal: 10,
        justifyContent: "center"
    },
    gameName: {
        color: appColors.grey,
        fontFamily: appFonts.bold,
        fontSize: 20
    }
})
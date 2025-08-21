import React, { useEffect, useState } from "react";
import { Dimensions, FlatList, Image, Modal, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import SplashScreen from "../splashScreen/splashScreen";
import { appColors, appFonts } from "../common/appColors";
import { Divider } from "@rneui/base";
import * as Animatable from 'react-native-animatable'
import { LineChart } from "react-native-chart-kit";
import { useNavigation } from "@react-navigation/native";
// First define an interface for the content item type
interface ContentItem {
    title: string;
    image: any; // Using 'any' for now since it's a require() image
}

const StudentHome = () => {

    const navigation = useNavigation()
    //Variable used to return boolean for splash screen shown
    const [splashScreenModal, setSplashScreenModal] = useState(true)
    const [bodyContent, setBodyContent] = useState([{
        title: "Games",
        image: require("../assets/images/games.jpg"),
        navigate: "GameList"
    }, {
        title: "Acheivements",
        image: require("../assets/images/achievement.png"),
    }, {
        title: "Performance",
        image: require("../assets/images/performance.png"),
    }, {
        title: "Coach Notes",
        image: require("../assets/images/coachNotes.jpg"),
    }, {
        title: "Attendance",
        image: require("../assets/images/attendance.jpg"),
    }, {
        title: "Ratings & Reviews",
        image: require("../assets/images/ratings.png"),
    }])
    useEffect(() => {
        setTimeout(() => {
            setSplashScreenModal(false)
        }, 1500)
    }, [])
    const RenderItem = ({ item, index }: { item: ContentItem; index: number }) => {
        return (
            <Animatable.View
                style={studentHomeStyles.bodyContentItem}
                key={index}
                animation="slideInRight"
                delay={index * 150}
                duration={600}
                useNativeDriver
            >
                <TouchableOpacity
                    style={studentHomeStyles.touchableItem}
                    onPress={() => {
                        navigation?.navigate(item?.navigate)
                    }}
                >
                    <View style={studentHomeStyles.bodyContentImageContainer}>
                        <Image source={item.image} style={studentHomeStyles.bodyContentImage} />
                    </View>
                    <Text style={studentHomeStyles.bodyContentTitle}>{item.title}</Text>
                </TouchableOpacity>
            </Animatable.View>
        )
    }
    return (
        <View style={studentHomeStyles.container}>
            <StatusBar backgroundColor={appColors.primary} />
            {!splashScreenModal && <ScrollView showsVerticalScrollIndicator={false}>
                <View style={studentHomeStyles.headerContainer}>
                    <TouchableOpacity>
                        <Image source={require("../assets/images/appLogo.webp")} style={studentHomeStyles.logo} />
                    </TouchableOpacity>
                    <Text style={studentHomeStyles.title}>Sports Management App</Text>
                </View>
                <Divider style={studentHomeStyles.divider} />
                <View style={studentHomeStyles.bodyContainer}>
                    <View style={studentHomeStyles.bodyHeaderContainer}>
                        <View style={studentHomeStyles.logoContainer}>
                            <TouchableOpacity
                                onPress={() => {
                                    navigation.navigate("AddStory")
                                }}
                                style={studentHomeStyles.logoImageContainer}
                            >
                                <Image source={require("../assets/images/menLogo.png")} style={studentHomeStyles.studentLogo} />
                            </TouchableOpacity>
                            <Text style={studentHomeStyles.logoText}>Student</Text>
                        </View>
                        <View style={studentHomeStyles.studentInfoContainer}>
                            <Text style={studentHomeStyles.studentName}>John Doe</Text>
                            <Text style={studentHomeStyles.studentId}>198213093</Text>
                        </View>
                    </View>
                    <View style={studentHomeStyles.bodyContentContainer}>
                        <View>
                            <LineChart
                                data={{
                                    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                                    datasets: [
                                        {
                                            data: [80, 85, 75, 90, 70, 95, 85], // Sample data
                                        },
                                    ],
                                }}
                                width={Dimensions.get('window').width - 30}
                                height={220}
                                yAxisLabel=""
                                chartConfig={{
                                    backgroundColor: "#ffffff",
                                    backgroundGradientFrom: "#6a5acd",
                                    backgroundGradientTo: appColors?.primaryLight,
                                    decimalPlaces: 0,
                                    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                                    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                                    style: {
                                        borderRadius: 10,
                                    },
                                    propsForDots: {
                                        r: "6",
                                        strokeWidth: "2",
                                        stroke: "#ffa726",
                                    },
                                }}
                                style={{
                                    marginVertical: 10,
                                    borderRadius: 10,
                                    elevation: 10
                                }}
                            />
                        </View>
                        <FlatList
                            data={bodyContent}
                            renderItem={RenderItem}
                            keyExtractor={(item, index) => index.toString()}
                            numColumns={2}
                            columnWrapperStyle={{
                                justifyContent: 'space-between',
                                marginBottom: 15
                            }}
                            contentContainerStyle={{
                                paddingHorizontal: 5,
                                paddingVertical: 5
                            }}
                        />
                    </View>
                </View>
            </ScrollView>
            }
            <Modal
                visible={splashScreenModal}
            >
                <SplashScreen />
            </Modal>
        </View>
    )
}

export default StudentHome

const studentHomeStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appColors.primary
    },
    headerContainer: {
        padding: 15,
        flexDirection: "row"
    },
    logo: {
        width: 50,
        height: 50,
        resizeMode: "contain",
        borderRadius: 100,
        borderWidth: 2,
        borderColor: appColors.light
    },
    title: {
        color: appColors.light,
        fontSize: 22,
        fontFamily: appFonts.bold,
        marginTop: 10,
        marginLeft: 30
    },
    bodyContainer: {
        flex: 1,
        padding: 15
    },
    bodyHeaderContainer: {
        flexDirection: "row",
        alignItems: "center"
    },
    studentLogo: {
        width: 100,
        height: 100,
        resizeMode: "contain",
        zIndex: -1
    },
    studentInfoContainer: {
        marginLeft: "7%"
    },
    studentName: {
        color: appColors.primary,
        fontSize: 20,
        fontFamily: appFonts.bold,
        backgroundColor: appColors.light,
        padding: 5,
        borderRadius: 20,
        width: 250,
        textAlign: "center",
        elevation: 10,
        marginBottom: 20
    },
    studentId: {
        color: appColors.primary,
        fontSize: 20,
        fontFamily: appFonts.bold,
        width: 250,
        textAlign: "center",
        elevation: 10,
        marginBottom: 10,
        backgroundColor: appColors.light,
        padding: 5,
        borderRadius: 20,
    },
    logoImageContainer: {
        borderWidth: 10,
        borderColor: appColors.primaryLight,
        borderRadius: 100,
    },
    logoContainer: {
        alignItems: "center",
        justifyContent: "center",
    },
    logoText: {
        color: appColors.light,
        fontSize: 16,
        fontFamily: appFonts.bold,
        marginTop: 5,
    },
    divider: {
        marginVertical: 5
    },
    bodyContentContainer: {

        paddingVertical: 30
    },
    bodyContentItem: {
        width: '48%',
        marginBottom: 5,
        padding: 5,
        height: 120,
    },
    bodyContentTitle: {
        fontSize: 16,
        fontFamily: appFonts.bold,
        color: appColors.light,
        textAlign: 'center',
        marginTop: 5,
        width: '100%'
    },
    bodyContentImage: {
        width: 50,
        height: 50,
        borderRadius: 100,
        zIndex: 1
    },
    bodyContentImageContainer: {
        backgroundColor: appColors.light,
        borderRadius: 100,
        borderWidth: 5,
        borderColor: appColors.lightPink,
        marginRight: 5,
        zIndex: 10
    },
    touchableItem: {
        alignItems: "center",
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        backgroundColor: appColors.primaryLight,
        borderRadius: 10,
        elevation: 10,
        zIndex: 10
    }
})

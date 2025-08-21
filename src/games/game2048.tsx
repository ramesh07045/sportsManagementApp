import React, { useEffect, useRef, useState } from "react";
import { Dimensions, PanResponder, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { appColors, appFonts } from "../common/appColors";
import { Icon } from "@rneui/base";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { asyncKey } from "../assets/asyncKeys";
import Popover from "react-native-popover-view";

const Game2048 = () => {
    const isFocused = useIsFocused()
    const navigation = useNavigation()
    const [number, setNumber] = useState([
        ["", "", "", ""],
        ["", "", "", ""],
        ["", "", "", ""],
        ["", "", "", ""]
    ])
    const [isGameOver, setIsGameOver] = useState(false)
    const [currentScore, setCurrentScore] = useState(0)
    const [dirtyPopover, setDirtyPopover] = useState(false)
    const [highestScore, setHighestScore] = useState(0)
    const { width } = Dimensions.get('window')
    useEffect(() => {
        if (isFocused) {
            getHighestScore()
        }
    }, [isFocused])

    const getHighestScore = async () => {
        setNumber(prev => {
            if (prev) {
                let val = [...prev]
                let selectedRow = Math.floor(Math.random() * 4)
                let selectedCell = Math.floor(Math.random() * 4)
                val[selectedRow][selectedCell] = [2, 4][Math.floor(Math.random() * 2)]
                return val
            }
        })
        const val = await AsyncStorage.getItem(asyncKey.highestScore)
        setHighestScore(val ? Number(val) : 0)
    }

    const goBack = async (value) => {
        if (value == "No") {
            setDirtyPopover(false)
        }
        else {
            setDirtyPopover(false)
            await AsyncStorage.setItem(asyncKey.highestScore, String(highestScore > currentScore ? highestScore : currentScore))
            navigation.goBack()
        }
    }

    const valueColors = (value) => {
        switch (value) {
            case 2: return "#eee4da";        // light beige
            case 4: return "#ede0c8";        // slightly darker beige
            case 8: return "#f2b179";        // orange
            case 16: return "#f59563";       // darker orange
            case 32: return "#f67c5f";       // red-orange
            case 64: return "#f65e3b";       // strong red
            case 128: return "#edcf72";      // gold
            case 256: return "#edcc61";      // golden yellow
            case 512: return "#edc850";      // darker golden yellow
            case 1024: return "#edc53f";     // bright yellow
            case 2048: return "#edc22e";     // deep yellow-gold
            default: return "transparent";       // empty cells
        }
    };

    const onSwipe = (swipe) => {
        setNumber((prev) => {
            if (prev) {
                let val = [...prev]
                let newArray = []
                if (swipe == "left") {
                    val?.map((cell) => {
                        let filterRow = cell.filter(value => value != "")
                        let newRow = []
                        for (let i = 0; i < filterRow.length; i++) {
                            if (filterRow[i] == filterRow[i + 1]) {
                                newRow.push(filterRow[i] * 2)
                                i++
                                setCurrentScore(prev => {
                                    let val = prev
                                    val = val + (filterRow[i] * 2)
                                    return val
                                })
                            }
                            else {
                                newRow.push(filterRow[i])
                            }
                        }
                        while (newRow.length < cell.length) {
                            newRow.push("");
                        }
                        newArray.push(newRow)
                    })
                }
                else if (swipe == "right") {
                    val.map((cell) => {
                        let filterRow = cell.filter(value => value != "")
                        let newRow = []
                        let finalRow = []
                        for (let i = filterRow.length - 1; i >= 0; i--) {
                            if (filterRow[i] == filterRow[i - 1]) {
                                newRow.push(filterRow[i] * 2)
                                i--;
                                setCurrentScore(prev => {
                                    let val = prev
                                    val = val + (filterRow[i] * 2)
                                    return val
                                })
                            }
                            else {
                                newRow.push(filterRow[i])
                            }
                        }
                        while (newRow.length < cell.length) {
                            newRow.push("")
                        }
                        let columnValue = 0;
                        for (let j = cell.length - 1; j >= 0; j--) {
                            finalRow[j] = newRow[columnValue]
                            columnValue++
                        }
                        newArray.push(finalRow)
                    })
                }
                else if (swipe == "up") {
                    newArray = Array(val.length).fill().map(() => Array(val.length).fill(""));
                    for (let i = 0; i < val.length; i++) {
                        let newcolomn = []
                        let filterColomn = []
                        let temp = 0
                        for (let j = 0; j < val.length; j++) {
                            if (val[j][i] != "") {
                                filterColomn.push(val[j][i])
                            }
                        }
                        while (temp < filterColomn.length) {
                            if ((filterColomn[temp] != undefined) && temp < filterColomn.length - 1 && filterColomn[temp] == filterColomn[temp + 1]) {
                                let addedValue = filterColomn[temp] * 2
                                setCurrentScore(prev => {
                                    let v = prev
                                    v = v + addedValue
                                    return v
                                })
                                newcolomn.push(addedValue)
                                temp += 2
                            }
                            else {
                                newcolomn.push(filterColomn[temp])
                                temp++
                            }
                        }
                        while (newcolomn.length < val.length) {
                            newcolomn.push("")
                        }
                        for (let j = 0; j < val.length; j++) {
                            newArray[j][i] = newcolomn[j]
                        }
                    }
                }
                else if (swipe == "down") {
                    newArray = Array(val.length).fill().map(() => Array(val.length).fill(""));
                    for (let i = val.length - 1; i >= 0; i--) {
                        let newcolomn = []
                        let filterColomn = []
                        let temp = 0
                        for (let j = val.length - 1; j >= 0; j--) {
                            if (val[j][i] != "") {
                                filterColomn.push(val[j][i])
                            }
                        }
                        while (temp < filterColomn.length) {
                            if (temp < filterColomn.length - 1 && filterColomn[temp] == filterColomn[temp + 1]) {
                                let addedValue = filterColomn[temp] * 2
                                setCurrentScore(prev => {
                                    let v = prev
                                    v = v + addedValue
                                    return v
                                })
                                newcolomn.push(addedValue)
                                temp += 2
                            }
                            else {
                                newcolomn.push(filterColomn[temp])
                                temp++
                            }
                        }
                        while (newcolomn.length < val.length) {
                            newcolomn.push("")
                        }
                        let columnValue = 0;
                        for (let j = val.length - 1; j >= 0; j--) {
                            newArray[j][i] = newcolomn[columnValue]
                            columnValue++
                        }
                    }
                }
                let temp = 1
                if (JSON.stringify(newArray) != JSON.stringify(val)) {
                    while (temp) {
                        let selectedRow = Math.floor(Math.random() * 4)
                        let selectedCell = Math.floor(Math.random() * 4)
                        if (newArray[selectedRow][selectedCell] == "") {
                            newArray[selectedRow][selectedCell] = [2, 4][Math.floor(Math.random() * 2)]
                            temp = 0
                        }
                    }
                    let count = 0
                    let value = 0
                    newArray.map((item) => {
                        item.map((val) => {
                            if (val != "")
                                count += 1
                        })
                    })
                    if (count >= 16) {
                        for (let i = 0; i < newArray.length; i++) {
                            for (let j = 0; j < newArray.length; j++) {
                                if (newArray[i][j + 1] != undefined && newArray[i + 1] != undefined) {
                                    if (newArray[i][j] != newArray[i][j + 1] && newArray[i][j] != newArray[i + 1][j]) {
                                        value += 1
                                    }
                                }
                                else if (newArray[i][j + 1] == undefined && newArray[i + 1] != undefined) {
                                    if (newArray[i][j] != newArray[i + 1][j]) {
                                        value += 1
                                    }
                                }
                                else if (newArray[i + 1] == undefined && newArray[i][j + 1] != undefined) {
                                    if (newArray[i][j] != newArray[i][j + 1]) {
                                        value += 1
                                    }
                                }

                            }
                        }
                        if (value == 15) {
                            setIsGameOver(true)
                        }
                    }
                }
                return newArray
            }
        })
    }

    const restart = async () => {
        let temp = [
            ["", "", "", ""],
            ["", "", "", ""],
            ["", "", "", ""],
            ["", "", "", ""]
        ]
        let selectedRow = Math.floor(Math.random() * 4)
        let selectedCell = Math.floor(Math.random() * 4)
        temp[selectedRow][selectedCell] = [2, 4][Math.floor(Math.random() * 2)]
        setNumber(temp)
        await AsyncStorage.setItem(asyncKey.highestScore, String(highestScore > currentScore ? highestScore : currentScore))
        setCurrentScore(0)
        setHighestScore((currentScore < highestScore) ? highestScore : currentScore)
        setIsGameOver(false)
    }

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderRelease: (evt, gestureState) => {
                if (gestureState.dy < -50) {
                    onSwipe("up")
                } else if (gestureState.dy > 50) {
                    onSwipe("down")
                } else if (gestureState.dx < -50) {
                    onSwipe("left")
                } else if (gestureState.dx > 50) {
                    onSwipe("right")
                }
            },
        })
    ).current;

    return (
        <View style={game2048Style.container}>
            <View style={game2048Style.headerContainer}>
                <TouchableOpacity
                    onPress={() => {
                        setDirtyPopover(true)
                    }}
                >
                    <Icon name="chevron-back" type="ionicon" size={30} color={appColors.light} />
                </TouchableOpacity>
                <Text style={game2048Style.heading}>2048</Text>
                <View></View>
            </View>
            <View style={{ alignItems: "center", justifyContent: "center" }}>
                <View style={game2048Style.currentScoreContainer}>
                    <Text style={game2048Style.currentScore}>{currentScore}</Text>
                </View>
                <View style={game2048Style.contentContainer} {...panResponder.panHandlers}>
                    {
                        number?.map((cell, index) => (
                            <View key={index} style={{ flexDirection: "row" }}>
                                {cell.map((value, i) => (
                                    <View key={i} style={game2048Style.cellStyle}>
                                        <Text style={[game2048Style.valueStyle, { backgroundColor: valueColors(value) }]}>{value}</Text>
                                    </View>
                                ))}
                            </View>
                        ))
                    }
                </View>
            </View>
            <View style={game2048Style.bottomContainer}>
                <Text style={game2048Style.highScore}>Highest Score : </Text>
                <Text style={game2048Style.score}>{(currentScore < highestScore) ? highestScore : currentScore}</Text>
            </View>
            <Popover isVisible={dirtyPopover} >
                <View style={game2048Style.popoverContainer}>
                    <Text style={game2048Style.popoverHeader}>Are sure you want to leave?</Text>
                    <View style={game2048Style.popoverButtonContainer}>
                        <TouchableOpacity style={game2048Style.popoverButton1}
                            onPress={() => {
                                goBack('No')
                            }}
                        >
                            <Text style={game2048Style.popoverButtonText1}>No</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => {
                                goBack('Yes')
                            }}
                            style={game2048Style.popoverButton2}>
                            <Text style={game2048Style.popoverButtonText2}>Yes</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Popover>
            <Popover isVisible={isGameOver} >
                <View style={[game2048Style.popoverContainer, { width: width - 100 }]}>
                    <Text style={game2048Style.popoverHeader}>Game Over!</Text>
                    <Text style={game2048Style.popoverHeader}>Your Score : {currentScore}</Text>
                    <View style={game2048Style.popoverButtonContainer}>
                        <TouchableOpacity
                            onPress={() => {
                                restart()
                            }}
                            style={game2048Style.popoverButton2}>
                            <Text style={game2048Style.popoverButtonText2}>Retry</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Popover>
        </View>
    )
}

export default Game2048

const game2048Style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appColors.primary,
        justifyContent: "space-between"
    },
    headerContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 10,
        alignItems: "center"
    },
    heading: {
        color: appColors.light,
        fontSize: 20,
        fontFamily: appFonts.bold
    },
    bottomContainer: {
        backgroundColor: appColors.light,
        margin: 20,
        padding: 20,
        borderRadius: 10,
        elevation: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },
    highScore: {
        color: appColors.grey,
        fontSize: 18,
        fontFamily: appFonts.bold
    },
    score: {
        color: "black",
        fontFamily: appFonts.bold,
        fontSize: 20
    },
    currentScoreContainer: {
        borderColor: appColors.light,
        borderRadius: 10,
        borderWidth: 1,
        padding: 10,
        margin: 30,
        paddingHorizontal: 30,
        alignItems: "center",
        justifyContent: "center"
    },
    currentScore: {
        color: appColors.primaryLight,
        fontFamily: appFonts.bold,
        fontSize: 18,
        letterSpacing: 5
    },
    contentContainer: {
        backgroundColor: appColors.primaryLight,
        elevation: 10,
        padding: 10,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    cellStyle: {
        borderColor: appColors.primary,
        borderWidth: 1,
        margin: 2,
        borderRadius: 10,
        padding: 2,
        width: "20%"
    },
    valueStyle: {
        color: "black",
        fontFamily: appFonts.bold,
        paddingVertical: 20,
        borderRadius: 10,
        textAlign: "center",
        fontSize: 18
    },
    popoverContainer: {
        backgroundColor: appColors.light,
        padding: 20,
        borderRadius: 30,
        flex: 1,
    },
    popoverHeader: {
        fontFamily: appFonts.bold,
        fontSize: 18,
        textAlign: "center"
    },
    popoverButtonContainer: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        alignItems: "center",
        marginTop: 20
    },
    popoverButton1: {
        backgroundColor: appColors.grey,
        padding: 7,
        paddingHorizontal: 30,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
    },
    popoverButton2: {
        backgroundColor: appColors.primary,
        padding: 7,
        paddingHorizontal: 30,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 20,
    },
    popoverButtonText1: {
        color: appColors.light,
        fontSize: 16,
        fontFamily: appFonts.medium
    },
    popoverButtonText2: {
        color: appColors.light,
        fontSize: 16,
        fontFamily: appFonts.bold
    }
})
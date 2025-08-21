import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { appColors, appFonts } from "../common/appColors";
import { Icon } from "@rneui/base";
import { useNavigation } from "@react-navigation/native";
import Popover from "react-native-popover-view";

const Chess = () => {
    const [columns, setColoumns] = useState([
        [
            { coinName: "rook", backgroundColor: "white", colorFam: "black", selected: false, dotShown: false },
            { coinName: "knight", backgroundColor: "rgb(214, 158, 3)", colorFam: "black", selected: false, dotShown: false },
            { coinName: "bishop", backgroundColor: "white", colorFam: "black", selected: false, dotShown: false },
            { coinName: "queen", backgroundColor: "rgb(214, 158, 3)", colorFam: "black", selected: false, dotShown: false },
            { coinName: "king", backgroundColor: "white", colorFam: "black", selected: false, dotShown: false },
            { coinName: "bishop", backgroundColor: "rgb(214, 158, 3)", colorFam: "black", selected: false, dotShown: false },
            { coinName: "knight", backgroundColor: "white", colorFam: "black", selected: false, dotShown: false },
            { coinName: "rook", backgroundColor: "rgb(214, 158, 3)", colorFam: "black", selected: false, dotShown: false }
        ],
        [
            { coinName: "pawn", backgroundColor: "rgb(214, 158, 3)", colorFam: "black", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "white", colorFam: "black", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "rgb(214, 158, 3)", colorFam: "black", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "white", colorFam: "black", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "rgb(214, 158, 3)", colorFam: "black", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "white", colorFam: "black", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "rgb(214, 158, 3)", colorFam: "black", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "white", colorFam: "black", selected: false, dotShown: false }
        ],
        [
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false }
        ],
        [
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false }
        ],
        [
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false }
        ],
        [
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "rgb(214, 158, 3)", colorFam: "", selected: false, dotShown: false },
            { coinName: "", backgroundColor: "white", colorFam: "", selected: false, dotShown: false }
        ],
        [
            { coinName: "pawn", backgroundColor: "white", colorFam: "white", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "rgb(214, 158, 3)", colorFam: "white", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "white", colorFam: "white", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "rgb(214, 158, 3)", colorFam: "white", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "white", colorFam: "white", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "rgb(214, 158, 3)", colorFam: "white", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "white", colorFam: "white", selected: false, dotShown: false },
            { coinName: "pawn", backgroundColor: "rgb(214, 158, 3)", colorFam: "white", selected: false, dotShown: false }
        ],
        [
            { coinName: "rook", backgroundColor: "rgb(214, 158, 3)", colorFam: "white", selected: false, dotShown: false },
            { coinName: "knight", backgroundColor: "white", colorFam: "white", selected: false, dotShown: false },
            { coinName: "bishop", backgroundColor: "rgb(214, 158, 3)", colorFam: "white", selected: false, dotShown: false },
            { coinName: "queen", backgroundColor: "white", colorFam: "white", selected: false, dotShown: false },
            { coinName: "king", backgroundColor: "rgb(214, 158, 3)", colorFam: "white", selected: false, dotShown: false },
            { coinName: "bishop", backgroundColor: "white", colorFam: "white", selected: false, dotShown: false },
            { coinName: "knight", backgroundColor: "rgb(214, 158, 3)", colorFam: "white", selected: false, dotShown: false },
            { coinName: "rook", backgroundColor: "white", colorFam: "white", selected: false, dotShown: false }
        ]
    ]);

    const [initialStart, setInitialStart] = useState("white")
    const [selectedCoin, setSelectedCoin] = useState({})
    const [pawnChangePop, setPawnChangePop] = useState(false)
    const navigation = useNavigation()

    const changePawnPosition = (coiName) => {
        setColoumns(prev => {
            let val = [...prev]
            val[selectedCoin.column][selectedCoin.cell].coinName = coiName
            val[selectedCoin.column][selectedCoin.cell].selected = false
            return val
        })
        setPawnChangePop(false)
    }

    const selectCoin = (coloum, cell) => {
        setColoumns(prev => {
            let val = [...prev]
            val.map((item) => item.map((value) => value.dotShown = false))
            if (JSON.stringify(val[coloum][cell]) != JSON.stringify(selectedCoin.value)) {
                if (JSON.stringify(selectedCoin) != "{}")
                    val[selectedCoin?.column][selectedCoin?.cell].selected = false
                val[coloum][cell].selected = true
                if (val[coloum][cell].selected) {
                    if (val[coloum][cell].coinName == "pawn") {
                        if (val[coloum][cell].colorFam == "white") {
                            if (coloum == 0) {
                                setPawnChangePop(true)
                            }
                            else {
                                if (JSON.stringify(selectedCoin) != "{}" && val[selectedCoin.column - 2][selectedCoin.cell]?.dotShown == true)
                                    val[selectedCoin.column - 2][selectedCoin.cell].dotShown = false
                                if (JSON.stringify(selectedCoin) != "{}" && val[selectedCoin.column - 1][selectedCoin.cell]?.dotShown == true)
                                    val[selectedCoin.column - 1][selectedCoin.cell].dotShown = false
                                if (coloum == columns.length - 2) {
                                    val[coloum - 2][cell].dotShown = true
                                }
                                if (val[coloum - 1][cell].coinName == "")
                                    val[coloum - 1][cell].dotShown = true
                                //for 
                                if (cell != 0 && val[coloum - 1][cell - 1].coinName != "" && val[coloum - 1][cell - 1].colorFam == "black") {
                                    val[coloum - 1][cell - 1].dotShown = true
                                }
                                if (cell != 0 && val[coloum - 1][cell + 1].coinName != "" && val[coloum - 1][cell + 1].colorFam == "black") {
                                    val[coloum - 1][cell + 1].dotShown = true
                                }
                            }

                        }
                        else {
                            if (JSON.stringify(selectedCoin) != "{}" && val[selectedCoin.column + 2][selectedCoin.cell].dotShown == true)
                                val[selectedCoin.column + 2][selectedCoin.cell].dotShown = false
                            if (JSON.stringify(selectedCoin) != "{}" && val[selectedCoin.column + 1][selectedCoin.cell].dotShown == true)
                                val[selectedCoin.column + 1][selectedCoin.cell].dotShown = false
                            if (coloum == 1) {
                                val[coloum + 2][cell].dotShown = true
                            }
                            if (val[coloum + 1][cell].coinName == "")
                                val[coloum + 1][cell].dotShown = true
                            //for 
                            if (cell != 7 && val[coloum + 1][cell - 1].coinName != "" && val[coloum + 1][cell - 1].colorFam == "white") {
                                val[coloum + 1][cell - 1].dotShown = true
                            }
                            if (cell != 7 && val[coloum + 1][cell + 1].coinName != "" && val[coloum + 1][cell + 1].colorFam == "white") {
                                val[coloum + 1][cell + 1].dotShown = true
                            }

                        }
                    }
                }
            }
            return val
        })
    }

    const changePosition = (coloumn, cell) => {
        setColoumns(prev => {
            let val = [...prev]
            val.map((item) => item.map((value) => value.dotShown = false))
            val[coloumn][cell].coinName = selectedCoin.value.coinName
            val[coloumn][cell].colorFam = selectedCoin.value.colorFam
            val[coloumn][cell].selected = false
            val[selectedCoin.column][selectedCoin.cell].coinName = ""
            val[selectedCoin.column][selectedCoin.cell].colorFam = ""
            val[selectedCoin.column][selectedCoin.cell].selected = false
            return val
        })
        setSelectedCoin({})
        setInitialStart(initialStart == "white" ? "black" : "white")
    }
    return (
        <View style={ChessStyle.container}>
            <View style={ChessStyle.header}>
                <TouchableOpacity
                    onPress={() => {
                        navigation.goBack()
                    }}
                >
                    <Icon name="chevron-back" type="ionicon" size={30} color={appColors.light} />
                </TouchableOpacity>
                <Text style={ChessStyle.headerText}>Chess</Text>
                <View></View>
            </View>
            <View style={ChessStyle.body}>
                <View style={ChessStyle.headerContainer}>
                    <Text>rgb(214, 158, 3) Turn </Text>
                </View>
                <View style={ChessStyle.bodyContainer}>
                    {
                        columns.map((cells, index) => {
                            return (
                                <View key={index} style={ChessStyle.cellContainer}>
                                    {cells?.map((value, i) => {
                                        return (
                                            <View key={i} style={[ChessStyle.cellStyle, { backgroundColor: value?.backgroundColor }]}>
                                                <TouchableOpacity
                                                    onPress={() => {
                                                        if (value?.dotShown == true) {
                                                            changePosition(index, i)
                                                        }
                                                        else if (value?.colorFam == initialStart) {
                                                            setSelectedCoin({ value, column: index, cell: i })
                                                            selectCoin(index, i)
                                                        }
                                                    }}
                                                >
                                                    <Image
                                                        source={
                                                            value?.colorFam == "black" ?
                                                                value?.coinName == "king" ?
                                                                    require('../assets/images/kingBlack.png')
                                                                    : value?.coinName == "queen" ?
                                                                        require('../assets/images/queenBlack.png')
                                                                        : value?.coinName == "bishop" ?
                                                                            require('../assets/images/bishopBlack.png')
                                                                            : value?.coinName == "rook" ?
                                                                                require('../assets/images/rootBlack.png')
                                                                                : value?.coinName == "knight" ?
                                                                                    require('../assets/images/knightBlack.png')
                                                                                    : require('../assets/images/pawnBlack.png')
                                                                : value?.colorFam == "white" ?
                                                                    value?.coinName == "king" ?
                                                                        require('../assets/images/kingWhite.png')
                                                                        : value?.coinName == "queen" ?
                                                                            require('../assets/images/queenWhite.png')
                                                                            : value?.coinName == "bishop" ?
                                                                                require('../assets/images/bishopWhite.png')
                                                                                : value?.coinName == "rook" ?
                                                                                    require('../assets/images/rookWhite.png')
                                                                                    : value?.coinName == "knight" ?
                                                                                        require('../assets/images/knightWhite.png')
                                                                                        : require('../assets/images/pawnWhite.png')
                                                                    : null
                                                        }
                                                        style={{ width: 20, height: 30, opacity: value?.selected ? 0.5 : 1 }}
                                                    />
                                                    {
                                                        value?.dotShown && <View
                                                            style={{ width: 10, height: 10, borderRadius: 10, backgroundColor: "brown", position: "absolute", top: 10, left: 5 }}
                                                        ></View>
                                                    }
                                                </TouchableOpacity>
                                            </View>
                                        )
                                    })}
                                </View>
                            )
                        })
                    }
                </View>
                <View style={ChessStyle.headerContainer}>
                    <Text>rgb(214, 158, 3) Turn </Text>
                </View>
            </View>
            <Popover isVisible={pawnChangePop}>
                <View style={[ChessStyle.pawnChangeContainer]}>
                    <View>
                        <Text style={ChessStyle.pawnChangeHeader}>Change the Pawn</Text>
                    </View>
                    <View style={ChessStyle.pawnChangeBodyContainer}>
                        <TouchableOpacity
                            style={{ justifyContent: "center" }}
                            onPress={() => {
                                changePawnPosition("queen")
                            }}
                        >
                            <Image
                                source={require('../assets/images/queenWhite.png')}
                                style={{ width: 50, height: 70, marginRight: 15 }}
                            />
                            <Text style={{ marginRight: 15, marginTop: 10, color: appColors.grey, fontFamily: appFonts.bold }}>Queen</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{ justifyContent: "center" }}
                            onPress={() => {
                                changePawnPosition("queen")
                            }}
                        >
                            <Image
                                source={require('../assets/images/bishopWhite.png')}
                                style={{ width: 50, height: 70, marginRight: 15 }}
                            />
                            <Text style={{ marginRight: 15, marginTop: 10, color: appColors.grey, fontFamily: appFonts.bold }}>Bishop</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{ justifyContent: "center" }}
                            onPress={() => {
                                changePawnPosition("queen")
                            }}
                        >
                            <Image
                                source={require('../assets/images/rookWhite.png')}
                                style={{ width: 50, height: 70, marginRight: 15 }}
                            />
                            <Text style={{ marginRight: 15, marginTop: 10, color: appColors.grey, fontFamily: appFonts.bold }}>Rook</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{ justifyContent: "center" }}
                            onPress={() => {
                                changePawnPosition("queen")
                            }}
                        >

                            <Image
                                source={require('../assets/images/knightWhite.png')}
                                style={{ width: 50, height: 70, marginRight: 15 }}
                            />
                            <Text style={{ marginRight: 15, marginTop: 10, color: appColors.grey, fontFamily: appFonts.bold }}>Knight</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Popover>
        </View >
    )
}

export default Chess

const ChessStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appColors.primary,
    },
    headerContainer: {
        margin: 10,
        backgroundColor: appColors.light,
        padding: 10,
        borderRadius: 10
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        margin: 10
    },
    body: {
        justifyContent: "space-between",
        flex: 1
    },
    headerText: {
        color: appColors.light,
        fontSize: 18,
        fontFamily: appFonts.bold
    },
    cellContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },
    cellStyle: {
        padding: 15,
    },
    bodyContainer: {
        margin: 5,
        borderColor: appColors.primaryLight,
        borderWidth: 10,
        zIndex: 10,
        elevation: 10,
        borderRadius: 15
    },
    pawnChangeContainer: {
        backgroundColor: appColors.light,
        borderRadius: 10
    },
    pawnChangeBodyContainer: {
        flexDirection: "row",
        marginVertical: 30,
        marginHorizontal: 30,
        alignItems: "center",
        justifyContent: "center"
    },
    pawnChangeHeader: {
        textAlign: "center",
        backgroundColor: appColors.lightPink,
        padding: 10,
        fontSize: 18,
        color: appColors.light,
        fontFamily: appFonts.bold
    }
})
import React, { useEffect, useRef, useState, useMemo } from 'react'
import { Animated, FlatList, Image, Modal, PanResponder, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { appColors, appFonts } from '../common/appColors'
import { Card, color, Divider, Icon, Input } from '@rneui/base'
import { useNavigation } from '@react-navigation/native'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'

const AddStory = () => {
    const navigation = useNavigation()

    const colors = ['red', 'blue', 'green', 'orange', 'purple', 'pink', 'black', 'white', 'yellow'];
    const backgroundColor = [
        '#4A4A4A', // Dark Gray  
        '#5D4037', // Brown  
        '#37474F', // Blue Gray  
        '#455A64', // Dark Blue Gray    
        '#263238', // Almost Black  
        '#3E2723', // Dark Brown  
        '#1B5E20', // Dark Green  
        '#004D40', // Teal  
        '#2C3E50', // Midnight Blue  
        '#4E342E',  // Deep Brown  
        '#000000'
    ];
    const [selectedColor, setSelectedColor] = useState("")

    const [imageDetails, setImageDetails] = useState({
        count: 0,
        values: []
    })

    const [selectedBackgroundColor, setSelectedBackgroundColor] = useState("")
    const [isDragging, setIsDragging] = useState(false)
    const [dirtyCheck, setDirtyCheck] = useState(false)

    const dirtyMessage = {
        content: "You will lose any changes if you go back",
        buttons: [
            'Discard',
            "Save Draft",
            "Cancel"
        ]
    }

    // Define types for our state
    interface TextItem {
        text: string;
        color: string;
    }

    interface Position {
        position: Animated.ValueXY;
        scale: Animated.Value;
        rotation: Animated.Value;
    }

    const [textDetails, setTextDetails] = useState<{
        count: number;
        values: TextItem[];
    }>({
        count: 0,
        values: []
    });

    const [textModalText, setTextModalText] = useState('')
    const [textModal, setTextModal] = useState(false)

    // Initialize positions with empty arrays
    const [textPositions, setTextPositions] = useState<Position[]>([]);
    const [imagePositions, setImagePositions] = useState<Position[]>([]);
    const [trashIconPos, setTrashIconPos] = useState({})
    // Create a single pan responder instance
    const panResponder = useMemo(() => {
        let lastScale = 1;
        let lastRotation = 0;
        let initialDistance = 0;
        let initialRotation = 0;  // Add this to track initial rotation

        return (position, scale, rotation, index, xRemovePosition, yRemovePosition, isImage) => PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                position.setOffset({
                    x: position.x._value,
                    y: position.y._value
                });
                position.setValue({ x: 0, y: 0 });
                setIsDragging(true);
                initialRotation = 0;  // Reset initial rotation
                lastRotation = rotation._value;  // Store current rotation
            },
            onPanResponderMove: (event, gestureState) => {
                if (gestureState.moveY >= (yRemovePosition - 20) &&
                    gestureState.moveX >= (xRemovePosition - 5) &&
                    gestureState.moveX <= (xRemovePosition + 50) &&
                    gestureState.moveY <= (yRemovePosition + 50)
                ) {
                    scale.setValue(.7);
                }
                else {
                    if (scale._value == .7) {
                        scale.setValue(lastScale);
                    }
                }
                if (event.nativeEvent.changedTouches?.length === 2) {
                    // Handle pinch and rotation
                    const touches = event.nativeEvent.changedTouches;
                    const touch1 = touches[0];
                    const touch2 = touches[1];

                    const dx = touch1.pageX - touch2.pageX;
                    const dy = touch1.pageY - touch2.pageY;

                    const currentDistance = Math.sqrt(dx * dx + dy * dy);
                    const currentRotation = Math.atan2(dy, dx) * (180 / Math.PI);

                    if (initialDistance === 0) {
                        initialDistance = currentDistance;
                        initialRotation = currentRotation;  // Store initial rotation angle
                    } else {
                        // Handle scaling
                        const newScale = (currentDistance / initialDistance) * lastScale;
                        scale.setValue(newScale);

                        // Handle rotation
                        const rotationDelta = currentRotation - initialRotation;
                        rotation.setValue(lastRotation + rotationDelta);  // Add to last rotation
                    }

                    if (gestureState.moveY >= 688 &&
                        gestureState.moveX >= 199 &&
                        gestureState.moveX <= 250) {
                    }
                } else {
                    // Handle drag
                    position.setValue({
                        x: gestureState.dx,
                        y: gestureState.dy
                    });
                }
            },
            onPanResponderRelease: (event, gestureState) => {
                position.flattenOffset();
                lastScale = scale._value;
                lastRotation = rotation._value;  // Store final rotation
                initialDistance = 0;
                initialRotation = 0;  // Reset initial rotation
                setIsDragging(false);

                // Check if item is dropped on trash
                if (gestureState.moveY >= (yRemovePosition - 20) &&
                    gestureState.moveX >= (xRemovePosition - 5) &&
                    gestureState.moveX <= (xRemovePosition + 50) &&
                    gestureState.moveY <= (yRemovePosition + 50)
                ) {
                    // Handle deletion logic here
                    if (isImage) {
                        removeImage(index)
                    }
                    else {
                        removeText(index)
                    }
                }
            }
        });
    }, []);

    const trashIconRef = useRef<View>(null);

    useEffect(() => {
        if (trashIconRef.current) {
            trashIconRef.current.measure((fx, fy, width, height, px, py) => {
                console.log("Absolute Position:", { px, py });
                setTrashIconPos({ px, py })
            });
        }
    }, [isDragging]);

    // Update positions when items change
    useEffect(() => {
        setTextPositions(prevPositions => {
            // Keep existing positions and only add new ones
            const newPositions = textDetails.values.map((_, index) => {
                if (prevPositions[index]) {
                    return prevPositions[index]; // Keep existing position
                }
                // Create new position only for new items
                return {
                    position: new Animated.ValueXY({
                        x: Math.random() * 100 - 50, // Random initial x position
                        y: Math.random() * 100 + 100  // Random initial y position
                    }),
                    scale: new Animated.Value(1),
                    rotation: new Animated.Value(0)
                };
            });
            return newPositions;
        });
    }, [textDetails.values.length]);

    useEffect(() => {
        setImagePositions(prevPositions => {
            // Keep existing positions and only add new ones
            const newPositions = imageDetails.values.map((_, index) => {
                if (prevPositions[index]) {
                    return prevPositions[index]; // Keep existing position
                }
                // Create new position only for new items
                return {
                    position: new Animated.ValueXY({
                        x: Math.random() * 100 - 50, // Random initial x position
                        y: Math.random() * 100 + 100  // Random initial y position
                    }),
                    scale: new Animated.Value(1),
                    rotation: new Animated.Value(0)
                };
            });
            return newPositions;
        });
    }, [imageDetails.values.length]);

    const removeImage = (index: number) => {
        setImageDetails((prev) => {
            const newValues = [...prev.values];
            newValues.splice(index, 1);
            return {
                count: newValues.length,
                values: newValues
            };
        });
        setImagePositions((prev) => {
            const newPositions = [...prev];
            newPositions.splice(index, 1);
            return newPositions;
        });
    }

    const removeText = (index: number) => {
        setTextDetails((prev) => {
            const newValues = [...prev.values];
            newValues.splice(index, 1);
            return {
                count: newValues.length,
                values: newValues
            };
        });
        setTextPositions((prev) => {
            const newPositions = [...prev];
            newPositions.splice(index, 1);
            return newPositions;
        });
    }
    // Update the text addition logic
    const handleAddText = () => {
        if (textModalText) {
            setTextDetails(prev => {
                const newValues = [...prev.values, { text: textModalText, color: selectedColor || appColors.light }];
                return {
                    count: newValues.length,
                    values: newValues
                };
            });
            setTextModalText('');
            setSelectedColor('');
            setTextModal(false);
        }
    };

    const openGallery = () => {
        launchImageLibrary({ mediaType: "mixed", quality: 1 }, response => {
            if (response?.assets?.length) {
                setImageDetails(prev => {
                    let val = { ...prev }
                    val.count += 1
                    val.values.push(response?.assets[0]?.uri)
                    return val
                })
            }
        })
    }

    const openCamera = () => {
        launchCamera({ mediaType: "mixed", quality: 1 }, response => {
            if (response?.assets?.length) {
                setImageDetails(prev => {
                    let val = { ...prev }
                    val.count += 1
                    val.values.push(response?.assets[0]?.uri)
                    return val
                })
            }
        })
    }

    const dirtyConfirmation = (item) => {
        if (item == "Discard") {
            setDirtyCheck(false)
            navigation.goBack()
        }
        else if (item == "Save Draft") {
            setDirtyCheck(false)
            navigation.goBack()
        }
        else {
            setDirtyCheck(false)
        }
    }

    const TextRender = (({ item, index }) => {
        return (
            <Pressable
                onPress={() => {
                    setSelectedColor(item)
                }}
                style={{
                    backgroundColor: item,
                    width: selectedColor == item ? 40 : 30,
                    height: selectedColor == item ? 40 : 30,
                    margin: 10,
                    borderRadius: 50,
                    borderWidth: selectedColor == item ? 4 : 0,
                }}
            > </Pressable>
        )
    })

    const renderDraggableItem = (item: any, index: number, xRemovePosition, yRemovePosition, isImage: boolean) => {
        const positions = isImage ? imagePositions : textPositions;
        const position = positions[index]?.position;
        const scale = positions[index]?.scale;
        const rotation = positions[index]?.rotation;

        if (!position || !scale || !rotation) return null;

        const itemPanResponder = panResponder(position, scale, rotation, index, xRemovePosition, yRemovePosition, isImage);

        return (
            <Animated.View
                key={`${isImage ? 'image' : 'text'}-${index}`
                }
                style={{
                    transform: [
                        ...position.getTranslateTransform(),
                        { scale },
                        {
                            rotate: rotation.interpolate({
                                inputRange: [-360, 360],
                                outputRange: ['-360deg', '360deg']
                            })
                        }
                    ],
                    position: 'absolute',
                    zIndex: 10,
                    alignItems: "center"
                }
                }
                {...itemPanResponder.panHandlers}
            >
                {
                    isImage ? (
                        <Image
                            source={{ uri: item }}
                            style={{ width: 150, height: 150 }}
                            resizeMode='contain'
                        />
                    ) : (
                        <Text style={{
                            color: item.color || appColors.light,
                            fontSize: 20,
                            fontFamily: appFonts.bold,
                            textAlign: 'center',
                            padding: 10,
                            minWidth: 100  // Add minimum width for better handling
                        }}>
                            {item.text}
                        </Text>
                    )}
            </Animated.View>
        );
    };

    return (
        <View style={[addStoryStyle.container, { backgroundColor: selectedBackgroundColor ? selectedBackgroundColor : appColors.primary }]} >
            <View style={addStoryStyle.headerContainer}>
                <TouchableOpacity
                    onPress={
                        () => {
                            if (textDetails?.count > 0 || imageDetails?.count > 0) {
                                setDirtyCheck(true)
                            }
                            else {
                                navigation.goBack()
                            }
                        }
                    }
                >
                    <Icon name='close-circle' type='material-community' size={30} color={appColors.light} />
                </TouchableOpacity>
                < View style={addStoryStyle.leftHeader} >
                    <TouchableOpacity
                        onPress={
                            () => {
                                openCamera()
                            }
                        }
                    >
                        <Icon name='camera-plus-outline' type='material-community' size={30} color={appColors.light} style={{ marginRight: 10 }} />
                    </TouchableOpacity>
                    < TouchableOpacity
                        onPress={() => {
                            openGallery()
                        }}
                    >
                        <Icon name='images' type='entypo' size={30} color={appColors.light} style={{ marginRight: 10 }} />
                    </TouchableOpacity>
                    < TouchableOpacity
                        onPress={() => {
                            setTextModal(true)
                        }}
                    >
                        <Icon name='pencil-circle-outline' type='material-community' size={30} color={appColors.light} style={{ marginRight: 10 }} />
                    </TouchableOpacity>
                    < TouchableOpacity
                        onPress={() => {
                            setSelectedBackgroundColor(backgroundColor[Math.floor(Math.random() * backgroundColor.length)])
                        }}
                    >
                        <Icon name='color-palette-outline' type='ionicon' size={30} color={appColors.light} />
                    </TouchableOpacity>
                </View>
            </View>
            < View style={addStoryStyle.bodyContainer} >
                <View style={{ marginTop: 40, alignItems: "center" }}>
                    {imageDetails?.count > 0 &&
                        imageDetails?.values?.map((item, index) => renderDraggableItem(item, index, trashIconPos.px, trashIconPos.py, true))}
                    {
                        textDetails?.count > 0 &&
                        textDetails?.values?.map((item, index) => renderDraggableItem(item, index, trashIconPos.px, trashIconPos.py, false))
                    }
                </View>
                {
                    isDragging &&
                    <View style={{ bottom: 70, zIndex: 19, alignItems: "center" }} >
                        <View ref={trashIconRef} style={{ borderRadius: 30, padding: 10, paddingHorizontal: 14, borderWidth: 1, borderColor: appColors.light }}>
                            <Icon name='trash-o' type='font-awesome' size={30} color={appColors.light} />
                        </View>
                    </View>
                }
            </View>

            < Modal
                visible={textModal}
                transparent
                statusBarTranslucent
            >
                <View style={addStoryStyle.textModalContainer}>
                    <View style={addStoryStyle.textModalHeader}>
                        <Pressable
                            style={addStoryStyle.textModalButton}
                            onPress={() => {
                                setTextModal(false)
                            }}
                        >
                            <Text style={addStoryStyle.textModalText}> Cancel </Text>
                        </Pressable>
                        < Pressable
                            style={addStoryStyle.textModalButton}
                            onPress={handleAddText}
                        >
                            <Text style={addStoryStyle.textModalText}> Done </Text>
                        </Pressable>
                    </View>
                    < View style={addStoryStyle.textModalBody} >
                        <Input
                            autoFocus
                            placeholder='Type something'
                            inputContainerStyle={{ borderBottomWidth: 0 }}
                            textAlign='center'
                            multiline
                            inputStyle={{ color: selectedColor ? selectedColor : appColors.light }}
                            onChangeText={(text) => {
                                setTextModalText(text)
                            }}
                        />
                    </View>
                    < View style={{ marginBottom: 20 }}>
                        <FlatList
                            data={colors}
                            keyExtractor={(item, index) => index.toString()}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            renderItem={TextRender}
                            contentContainerStyle={{
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                        />
                    </View>
                </View>
            </Modal>
            < Modal
                visible={dirtyCheck}
                transparent
                statusBarTranslucent
            >
                <View style={[addStoryStyle.textModalContainer, { justifyContent: "center", alignItems: "center" }]}>
                    <Card
                        containerStyle={addStoryStyle.cardStyle}
                    >
                        <Text style={addStoryStyle.dialogHeader}> {dirtyMessage?.content} </Text>
                        {
                            dirtyMessage?.buttons?.map((item, index) => {
                                return (
                                    <View>
                                        <Divider />
                                        < TouchableOpacity
                                            onPress={() => {
                                                dirtyConfirmation(item)
                                            }
                                            }
                                        >
                                            <Text style={addStoryStyle.dialogButton} > {item} </Text>
                                        </TouchableOpacity>
                                    </View>
                                )
                            })
                        }
                    </Card>
                </View>
            </Modal>
        </View>
    )
}

export default AddStory

const addStoryStyle = StyleSheet.create({
    container: {
        flex: 1,
    },
    headerContainer: {
        flexDirection: "row",
        alignItems: "center",
        margin: 10,
        justifyContent: "space-between",
        zIndex: 10
    },
    leftHeader: {
        flexDirection: "row",
        alignItems: "flex-end"
    },
    bodyContainer: {
        position: "absolute",
        width: "100%",
        height: "100%",
        justifyContent: "space-between"
    },
    textModalContainer: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)"
    },
    textModalHeader: {
        flexDirection: "row",
        marginTop: 40,
        margin: 20,
        justifyContent: "space-between",
        alignItems: "center"
    },
    textModalButton: {
        backgroundColor: appColors.light,
        padding: 3,
        paddingHorizontal: 10,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 15
    },
    textModalText: {
        fontFamily: appFonts.medium,
        fontSize: 14
    },
    textModalBody: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    cardStyle: {
        backgroundColor: "rgb(53, 53, 53)",
        borderWidth: 0,
        elevation: 10,
        borderRadius: 20,
        padding: 0,
        width: "75%"
    },
    dialogHeader: {
        color: appColors.light,
        padding: 20,
        marginVertical: 10,
        textAlign: "center",
        fontFamily: appFonts.bold
    },
    dialogButton: {
        margin: 10,
        textAlign: "center",
        color: appColors.light,
        fontFamily: appFonts.bold
    }
})
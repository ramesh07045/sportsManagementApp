import React, { useEffect, useRef } from "react";
import { Text, View, Animated } from "react-native";
import { appColors } from "../common/appColors";

export function SplashScreen() {
    //Variable used to animate the background
    const widthPosition = useRef(new Animated.Value(0)).current
    //Hook is used to call the animation
    useEffect(() => {
        Animated.timing(widthPosition, {
            toValue: 1000,
            duration: 1000,
            useNativeDriver: false
        }
        ).start()
    }, [])

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <View>
                <Text style={{
                    marginTop: 10,
                    fontSize: 50,
                    fontWeight: "700",

                }}>Sports</Text>
                <Text style={{
                    marginTop: 10,
                    fontSize: 22,
                    fontWeight: "700",
                    textAlign: "center"
                }}>Management</Text>
            </View>
            <Animated.View style={{
                backgroundColor: appColors.primary,
                position: "absolute",
                width: widthPosition,
                height: widthPosition,
                zIndex: -1,
                borderRadius: 600
            }}>
            </Animated.View>
        </View>
    )
}

export default SplashScreen
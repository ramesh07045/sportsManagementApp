import React, { useEffect, useRef, useState } from "react";
import { Animated, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { appColors, appFonts } from "../../common/appColors";
import { Button, Icon, Input } from "@rneui/base";
import { useFormik } from "formik";
import * as Yup from 'yup'
import { useNavigation } from "@react-navigation/native";

const SignIn = () => {
    const navigation = useNavigation();
    //Variable used to set the input currently focused
    const [focus, setFocus] = useState({ userId: false, password: false })
    //Variable used for the password security
    const [eye, setEye] = useState(true)
    //Variable used for the user id label animation
    const userIdInputFocus = useRef(new Animated.Value(30)).current
    //Variable used for the password label animation
    const passwordInputFocus = useRef(new Animated.Value(30)).current
    //Variable used for the input popover fade animation
    const initialPopoverAnimation = useRef(new Animated.Value(0)).current
    //Variable used for the input popover move animation
    const tranformYAnimation = useRef(new Animated.Value(-20)).current
    //Variable used for the input validations
    const ValidationSchema = Yup.object().shape({
        userId: Yup.string()
            .required('User Id is required'),
        password: Yup.string()
            .required("Password is required")
    })
    //Variable used to store the formik hook
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            userId: '',
            password: ''
        },
        validationSchema: ValidationSchema,
        onSubmit: () => {
            console.log('sssssssssssssssss');

        }
    })
    //UseEffect hook for the label animation
    useEffect(() => {
        if (focus.userId && formik.values.userId == '') {
            Animated.timing(userIdInputFocus, {
                toValue: 0,
                useNativeDriver: false,
                duration: 300,
            }).start()
            if (formik.values.password == '')
                Animated.timing(passwordInputFocus, {
                    toValue: 30,
                    useNativeDriver: false,
                    duration: 300,
                }).start()
        }
        else if (focus.password) {
            if (formik.values.userId == '')
                Animated.timing(userIdInputFocus, {
                    toValue: 30,
                    useNativeDriver: false,
                    duration: 300,
                }).start()
            Animated.timing(passwordInputFocus, {
                toValue: 0,
                useNativeDriver: false,
                duration: 300,
            }).start()
        }
        else {
            if (formik.values.userId == '')

                Animated.timing(userIdInputFocus, {
                    toValue: 30,
                    useNativeDriver: false,
                    duration: 300,
                }).start()
            if (formik.values.password == '')

                Animated.timing(passwordInputFocus, {
                    toValue: 30,
                    useNativeDriver: false,
                    duration: 300,
                }).start()
        }
    }, [focus])
    //UseEffect hook for the input popover animation
    useEffect(() => {
        Animated.parallel([
            Animated.timing(initialPopoverAnimation, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true
            }),
            Animated.timing(tranformYAnimation, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true
            })
        ]).start()
    }, [])

    return (
        <View style={signInStyle.container}>
            <StatusBar backgroundColor={appColors.primary} barStyle={"light-content"} />
            <Animated.View style={[signInStyle.header, { opacity: initialPopoverAnimation }]}>
                <Text style={signInStyle.headerText}>Welcome</Text>
                <Text style={signInStyle.headerText}>Back</Text>
            </Animated.View>
            <Animated.View style={[signInStyle.body, { opacity: initialPopoverAnimation, transform: [{ translateY: tranformYAnimation }] }]}>
                <Animated.View style={{
                    transform: [{ translateY: userIdInputFocus }]
                }}>
                    <Text style={signInStyle.bodyText}>User ID</Text>
                </Animated.View>
                <Input
                    placeholder=""
                    inputContainerStyle={{ borderBottomWidth: 1 }}
                    containerStyle={{ marginBottom: 20 }}
                    inputStyle={{
                        fontFamily: appFonts.medium
                    }}
                    errorMessage={formik.touched.userId && formik.errors.userId ? formik.errors.userId : undefined}
                    errorStyle={{
                        fontSize: 16,
                        right: 5,
                        fontFamily: appFonts.medium
                    }}
                    onFocus={() => {
                        setFocus((prev) => {
                            let val = { ...prev }
                            val.userId = true
                            return val
                        })
                    }}
                    onBlur={() => {
                        setFocus((prev) => {
                            let val = { ...prev }
                            val.userId = false
                            return val
                        })
                        formik.setFieldTouched('userId', true)
                    }}
                    value={formik.values.userId}
                    onChangeText={(text) => {
                        formik.setFieldValue('userId', text)
                    }}
                />
                <Animated.View
                    style={{
                        transform: [{ translateY: passwordInputFocus }]
                    }}
                >
                    <Text style={signInStyle.bodyText}>Password</Text>
                </Animated.View>
                <Input
                    placeholder=""
                    inputContainerStyle={{ borderBottomWidth: 1 }}
                    errorMessage={formik.touched.password && formik.errors.password ? formik.errors.password : undefined}
                    errorStyle={{
                        fontSize: 16,
                        right: 5,
                        fontFamily: appFonts.medium
                    }}
                    inputStyle={{ fontFamily: appFonts.medium }}
                    secureTextEntry={eye}
                    containerStyle={{ marginBottom: 20 }}
                    onFocus={() => {
                        setFocus((prev) => {
                            let val = { ...prev }
                            val.password = true
                            return val
                        })
                    }}
                    onBlur={() => {
                        setFocus((prev) => {
                            let val = { ...prev }
                            val.password = false
                            return val
                        })
                        formik.setFieldTouched('password', true)
                    }}
                    value={formik.values.password}
                    onChangeText={(text) => {
                        formik.setFieldValue('password', text)
                    }}
                    rightIcon={
                        focus?.password || formik?.values?.password ?
                            <TouchableOpacity
                                onPress={() => {
                                    setEye(!eye)
                                }}
                            >
                                <Icon name={eye ? "eye-outline" : "eye-off-outline"} type="material-community" size={20} color={focus?.password ? appColors.primary : appColors.grey} />
                            </TouchableOpacity>
                            : undefined
                    }
                />
                <Button
                    title={"Login"}
                    titleStyle={{
                        color: appColors.light,
                        fontSize: 16,
                        fontFamily: appFonts.bold
                    }}
                    buttonStyle={{ backgroundColor: appColors.primary, borderRadius: 5, padding: 10 }}
                    onPress={() => {
                        formik.handleSubmit()
                    }}
                />
                <TouchableOpacity>
                    <Text
                        style={signInStyle.forgotPasswordText}
                    >Forgot password ?</Text>
                </TouchableOpacity>
            </Animated.View>
            <TouchableOpacity
                style={signInStyle.bottom}
                onPress={() => navigation.navigate('SignUp')}
            >
                <Text style={signInStyle.signUpText}>Sign up</Text>
                <Icon name="arrow-right-drop-circle" type="material-community" size={20} color={appColors.light} />
            </TouchableOpacity>
        </View>
    )
}

export default SignIn

const signInStyle = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "space-between",
        backgroundColor: appColors.primary,
        padding: 15
    },
    header: {
    },
    headerText: {
        color: appColors.light,
        fontSize: 40,
        fontFamily: appFonts.bold
    },
    body: {
        backgroundColor: appColors.light,
        borderRadius: 30,
        elevation: 10,
        padding: 20,
        paddingVertical: 50
    },
    bottom: {
        flexDirection: "row",
        justifyContent: "flex-end",
        alignItems: "center",
        bottom: 15
    },
    signUpText: {
        color: appColors.light,
        fontSize: 18,
        fontFamily: appFonts.bold,
        paddingRight: 10,
    },
    bodyText: {
        left: 10,
        fontSize: 18,
        fontFamily: appFonts.bold,
        color: appColors.grey
    },
    forgotPasswordText: {
        marginTop: 20,
        textAlign: "center",
        fontSize: 18,
        color: appColors.grey,
        textDecorationLine: "underline",
        fontFamily: appFonts.medium
    }
})
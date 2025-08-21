import React, { useEffect, useRef, useState } from "react";
import { Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View, StatusBar } from "react-native";
import { Button, Icon, Input } from "@rneui/base";
import * as Yup from 'yup'
import { useFormik } from "formik";
import { appColors, appFonts } from "../../common/appColors";
import DropDownPicker from "react-native-dropdown-picker";
import { useNavigation } from "@react-navigation/native";

const SignUp = () => {
    //Variable used to store the navigation object
    const navigation = useNavigation();
    //Variable used to set the input currently focused
    const [focus, setFocus] = useState({ name: false, role: false, studentId: false, teacherId: false, password: false, confirmPassword: false, mobileNumber: false })
    //Variable used for the password label animation
    const passwordInputFocus = useRef(new Animated.Value(30)).current
    //Variable used for the Name label animation
    const nameInputFocus = useRef(new Animated.Value(30)).current
    //Variable used for the role label animation
    const roleInputFocus = useRef(new Animated.Value(30)).current
    //Variable used for the confirm password label animation
    const confirmPasswordInputFocus = useRef(new Animated.Value(30)).current
    //Variable used for the phone number label animation
    const phoneNumberInputFocus = useRef(new Animated.Value(30)).current
    //Variable used for the teacher id label animation
    const teacherIdInputFocus = useRef(new Animated.Value(30)).current
    //Variable used for the student id label animation
    const studentIdInputFocus = useRef(new Animated.Value(30)).current
    //Variable used for the input popover move animation
    const tranformYAnimation = useRef(new Animated.Value(20)).current
    //Variable used for the password security
    const [eye, setEye] = useState({ password: false, confirmPassword: false })
    //Variable used to set the dropdown open state
    const [open, setOpen] = useState(false);
    //Variable used to store the dropdown selected values
    const [value, setValue] = useState(null);
    //Variable used to store the dropdown items
    const [items, setItems] = useState([
        {
            label: "Student",
            value: "student",
        },
        {
            label: "Parent",
            value: "parent",
        },
        {
            label: "Teacher",
            value: "Teacher"
        }
    ]);
    //Variable used for the input validations
    const ValidationSchema = Yup.object().shape({
        name: Yup.string()
            .required('Name is required'),
        role: Yup.string()
            .required("Role is required"),
        studentId: Yup.string()
            .when('role', {
                is: (val: string) => val === 'student' || val === 'parent',
                then: (schema) => schema.required("Student Id is required"),
                otherwise: (schema) => schema.notRequired(),
            }),
        teacherId: Yup.string()
            .when('role', {
                is: 'Teacher',
                then: (schema) => schema.required("Teacher Id is required"),
                otherwise: (schema) => schema.notRequired(),
            }),
        mobileNumber: Yup.string()
            .required("Mobile number is required"),
        password: Yup.string()
            .required("Password is required"),
        confirmPassword: Yup.string()
            .required("Confirm Password is required")
    })
    //Variable used to store the formik hook
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: '',
            role: "",
            studentId: '',
            teacherId: '',
            mobileNumber: "",
            password: '',
            confirmPassword: '',
        },
        validationSchema: ValidationSchema,
        onSubmit: () => {
            console.log('sssssssssssssssss');
        }
    })
    //Variable used for height animations
    const studentIdHeight = useRef(new Animated.Value(0)).current;
    const teacherIdHeight = useRef(new Animated.Value(0)).current;

    //Update the useEffect hook for label animations
    useEffect(() => {
        // Name input animation
        if (focus.name && formik.values.name === '') {
            Animated.timing(nameInputFocus, {
                toValue: 0,
                useNativeDriver: false,
                duration: 300,
            }).start();
        } else if (!focus.name && formik.values.name === '') {
            Animated.timing(nameInputFocus, {
                toValue: 30,
                useNativeDriver: false,
                duration: 300,
            }).start();
        }

        // Role input animation
        if (focus.role && formik.values.role === '') {
            Animated.timing(roleInputFocus, {
                toValue: 0,
                useNativeDriver: false,
                duration: 300,
            }).start();
        } else if (!focus.role && formik.values.role === '') {
            Animated.timing(roleInputFocus, {
                toValue: 30,
                useNativeDriver: false,
                duration: 300,
            }).start();
        }

        // Teacher ID input animation
        if (focus.teacherId && formik.values.teacherId === '') {
            Animated.timing(teacherIdInputFocus, {
                toValue: 0,
                useNativeDriver: false,
                duration: 300,
            }).start();
        } else if (!focus.teacherId && formik.values.teacherId === '') {
            Animated.timing(teacherIdInputFocus, {
                toValue: 30,
                useNativeDriver: false,
                duration: 300,
            }).start();
        }

        // Student ID input animation
        if (focus.studentId && formik.values.studentId === '') {
            Animated.timing(studentIdInputFocus, {
                toValue: 0,
                useNativeDriver: false,
                duration: 300,
            }).start();
        } else if (!focus.studentId && formik.values.studentId === '') {
            Animated.timing(studentIdInputFocus, {
                toValue: 30,
                useNativeDriver: false,
                duration: 300,
            }).start();
        }

        // Password input animation
        if (focus.password && formik.values.password === '') {
            Animated.timing(passwordInputFocus, {
                toValue: 0,
                useNativeDriver: false,
                duration: 300,
            }).start();
        } else if (!focus.password && formik.values.password === '') {
            Animated.timing(passwordInputFocus, {
                toValue: 30,
                useNativeDriver: false,
                duration: 300,
            }).start();
        }

        // Confirm Password input animation
        if (focus.confirmPassword && formik.values.confirmPassword === '') {
            Animated.timing(confirmPasswordInputFocus, {
                toValue: 0,
                useNativeDriver: false,
                duration: 300,
            }).start();
        } else if (!focus.confirmPassword && formik.values.confirmPassword === '') {
            Animated.timing(confirmPasswordInputFocus, {
                toValue: 30,
                useNativeDriver: false,
                duration: 300,
            }).start();
        }

        // Phone Number input animation
        if (focus.mobileNumber && formik.values.mobileNumber === '') {
            Animated.timing(phoneNumberInputFocus, {
                toValue: 0,
                useNativeDriver: false,
                duration: 300,
            }).start();
        } else if (!focus.mobileNumber && formik.values.mobileNumber === '') {
            Animated.timing(phoneNumberInputFocus, {
                toValue: 30,
                useNativeDriver: false,
                duration: 300,
            }).start();
        }
    }, [focus])

    // UseEffect hook for the input popover animation
    useEffect(() => {
        Animated.timing(tranformYAnimation, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true
        }).start()
    }, [])

    // Add this useEffect to handle height animations when role changes
    useEffect(() => {
        if (value === 'student' || value === 'parent') {
            Animated.timing(studentIdHeight, {
                toValue: 100,
                duration: 300,
                useNativeDriver: false
            }).start();
            Animated.timing(teacherIdHeight, {
                toValue: 0,
                duration: 300,
                useNativeDriver: false
            }).start();
        } else if (value === 'Teacher') {
            Animated.timing(teacherIdHeight, {
                toValue: 100,
                duration: 300,
                useNativeDriver: false
            }).start();
            Animated.timing(studentIdHeight, {
                toValue: 0,
                duration: 300,
                useNativeDriver: false
            }).start();
        } else {
            Animated.timing(studentIdHeight, {
                toValue: 0,
                duration: 300,
                useNativeDriver: false
            }).start();
            Animated.timing(teacherIdHeight, {
                toValue: 0,
                duration: 300,
                useNativeDriver: false
            }).start();
        }
    }, [value]);

    return (
        <View style={signUpStyle.container}>
            <StatusBar backgroundColor={appColors.primary} barStyle="light-content" />
            <View style={signUpStyle.header}>
                <View style={signUpStyle.headerContainer}>
                    <TouchableOpacity
                        onPress={() => {
                            navigation.goBack()
                        }}
                    >
                        <Icon
                            name="arrow-left"
                            type="material-community"
                            size={30}
                            color={appColors.light}
                        />
                    </TouchableOpacity>
                    <Text style={signUpStyle.headerText}>Create an account</Text>
                </View>
            </View>
            <Animated.View style={[signUpStyle.body, { transform: [{ translateY: tranformYAnimation }] }]}>
                <View style={{ flex: 1 }}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        scrollEnabled={!open}
                        keyboardShouldPersistTaps="handled"
                    >
                        <Animated.View
                            style={{
                                transform: [{ translateY: nameInputFocus }]
                            }}
                        >
                            <Text style={signUpStyle.bodyText}>Name</Text>
                        </Animated.View>
                        <Input
                            placeholder=""
                            inputContainerStyle={{ borderBottomWidth: 1 }}
                            errorMessage={formik.touched.name && formik.errors.name ? formik.errors.name : undefined}
                            errorStyle={{
                                fontSize: 16,
                                right: 5,
                                fontFamily: appFonts.medium
                            }}
                            inputStyle={{ fontFamily: appFonts.medium }}
                            onFocus={() => {
                                setFocus((prev) => {
                                    let val = { ...prev }
                                    val.name = true
                                    return val
                                })
                            }}
                            onBlur={() => {
                                setFocus((prev) => {
                                    let val = { ...prev }
                                    val.name = false
                                    return val
                                })
                                formik.setFieldTouched('name', true)
                            }}
                            value={formik.values.name}
                            onChangeText={(text) => {
                                formik.setFieldValue('name', text)
                            }}
                        />

                        <Animated.View
                            style={{
                                transform: [{ translateY: roleInputFocus }]
                            }}
                        >
                            <Text style={signUpStyle.bodyText}>Role</Text>
                        </Animated.View>
                        <View style={{ zIndex: 2000 }}>
                            <DropDownPicker
                                open={open}
                                value={value}
                                items={items}
                                setOpen={setOpen}
                                setValue={setValue}
                                setItems={setItems}
                                onSelectItem={(item) => {
                                    formik.setFieldValue('role', item.value);
                                }}
                                scrollViewProps={{ nestedScrollEnabled: true }}
                                placeholder=""
                                style={{
                                    borderColor: appColors.grey,
                                    borderWidth: 0,
                                    borderBottomWidth: 1,
                                    paddingHorizontal: 10,
                                    backgroundColor: 'transparent',
                                }}
                                containerStyle={{
                                    marginBottom: 15,
                                }}
                                textStyle={{
                                    fontFamily: appFonts.medium,
                                    fontSize: 16,
                                }}
                                dropDownContainerStyle={{
                                    borderColor: appColors.grey,
                                    position: "absolute"
                                }}
                                onOpen={() => {
                                    setFocus(prev => ({ ...prev, role: true }));
                                }}
                                onClose={() => {
                                    setFocus(prev => ({ ...prev, role: false }));
                                    formik.setFieldTouched('role', true);
                                }}
                                labelStyle={{
                                    fontFamily: appFonts.medium,
                                    fontSize: 16,
                                }}
                                zIndex={2000}
                                zIndexInverse={1000}
                            />
                            {formik.touched.role && formik.errors.role && !value && (
                                <Text style={{
                                    fontSize: 16,
                                    marginLeft: 10,
                                    marginBottom: 15,
                                    color: appColors.red,
                                    fontFamily: appFonts.medium
                                }}>
                                    {formik.errors.role}
                                </Text>
                            )}
                        </View>

                        <Animated.View style={{ height: studentIdHeight, overflow: 'hidden' }}>
                            <Animated.View
                                style={{
                                    transform: [{ translateY: studentIdInputFocus }]
                                }}
                            >
                                <Text style={signUpStyle.bodyText}>Student Id</Text>
                            </Animated.View>
                            <Input
                                placeholder=""
                                inputContainerStyle={{ borderBottomWidth: 1 }}
                                errorMessage={formik.touched.studentId && formik.errors.studentId ? formik.errors.studentId : undefined}
                                errorStyle={{
                                    fontSize: 16,
                                    right: 5,
                                    fontFamily: appFonts.medium
                                }}
                                inputStyle={{ fontFamily: appFonts.medium }}
                                onFocus={() => {
                                    setFocus((prev) => {
                                        let val = { ...prev }
                                        val.studentId = true
                                        return val
                                    })
                                }}
                                onBlur={() => {
                                    setFocus((prev) => {
                                        let val = { ...prev }
                                        val.studentId = false
                                        return val
                                    })
                                    formik.setFieldTouched('studentId', true)
                                }}
                                value={formik.values.studentId}
                                onChangeText={(text) => {
                                    formik.setFieldValue('studentId', text)
                                }}
                            />
                        </Animated.View>

                        <Animated.View style={{ height: teacherIdHeight, overflow: 'hidden' }}>
                            <Animated.View
                                style={{
                                    transform: [{ translateY: teacherIdInputFocus }]
                                }}
                            >
                                <Text style={signUpStyle.bodyText}>Teacher Id</Text>
                            </Animated.View>
                            <Input
                                placeholder=""
                                inputContainerStyle={{ borderBottomWidth: 1 }}
                                errorMessage={formik.touched.teacherId && formik.errors.teacherId ? formik.errors.teacherId : undefined}
                                errorStyle={{
                                    fontSize: 16,
                                    right: 5,
                                    fontFamily: appFonts.medium
                                }}
                                inputStyle={{ fontFamily: appFonts.medium }}
                                onFocus={() => {
                                    setFocus((prev) => {
                                        let val = { ...prev }
                                        val.teacherId = true
                                        return val
                                    })
                                }}
                                onBlur={() => {
                                    setFocus((prev) => {
                                        let val = { ...prev }
                                        val.teacherId = false
                                        return val
                                    })
                                    formik.setFieldTouched('teacherId', true)
                                }}
                                value={formik.values.teacherId}
                                onChangeText={(text) => {
                                    formik.setFieldValue('teacherId', text)
                                }}
                            />
                        </Animated.View>

                        <Animated.View
                            style={{
                                transform: [{ translateY: passwordInputFocus }]
                            }}
                        >
                            <Text style={signUpStyle.bodyText}>Password</Text>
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
                            secureTextEntry={eye.password}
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
                                            setEye((prev) => {
                                                let val = { ...prev }
                                                val.password = !val.password
                                                return val
                                            })
                                        }}
                                    >
                                        <Icon name={eye.password ? "eye-outline" : "eye-off-outline"} type="material-community" size={20} color={focus?.password ? appColors.primary : appColors.grey} />
                                    </TouchableOpacity>
                                    : undefined
                            }
                        />

                        <Animated.View
                            style={{
                                transform: [{ translateY: confirmPasswordInputFocus }]
                            }}
                        >
                            <Text style={signUpStyle.bodyText}>Confirm Password</Text>
                        </Animated.View>
                        <Input
                            placeholder=""
                            inputContainerStyle={{ borderBottomWidth: 1 }}
                            errorMessage={formik.touched.confirmPassword && formik.errors.confirmPassword ? formik.errors.confirmPassword : undefined}
                            errorStyle={{
                                fontSize: 16,
                                right: 5,
                                fontFamily: appFonts.medium
                            }}
                            inputStyle={{ fontFamily: appFonts.medium }}
                            secureTextEntry={eye.confirmPassword}
                            onFocus={() => {
                                setFocus((prev) => {
                                    let val = { ...prev }
                                    val.confirmPassword = true
                                    return val
                                })
                            }}
                            onBlur={() => {
                                setFocus((prev) => {
                                    let val = { ...prev }
                                    val.confirmPassword = false
                                    return val
                                })
                                formik.setFieldTouched('confirmPassword', true)
                            }}
                            value={formik.values.confirmPassword}
                            onChangeText={(text) => {
                                formik.setFieldValue('confirmPassword', text)
                            }}
                            rightIcon={
                                focus?.confirmPassword || formik?.values?.confirmPassword ?
                                    <TouchableOpacity
                                        onPress={() => {
                                            setEye((prev) => {
                                                let val = { ...prev }
                                                val.confirmPassword = !val.confirmPassword
                                                return val
                                            })
                                        }}
                                    >
                                        <Icon name={eye.confirmPassword ? "eye-outline" : "eye-off-outline"} type="material-community" size={20} color={focus?.confirmPassword ? appColors.primary : appColors.grey} />
                                    </TouchableOpacity>
                                    : undefined
                            }
                        />

                        <Animated.View
                            style={{
                                transform: [{ translateY: phoneNumberInputFocus }]
                            }}
                        >
                            <Text style={signUpStyle.bodyText}>Phone Number</Text>
                        </Animated.View>
                        <Input
                            placeholder=""
                            inputContainerStyle={{ borderBottomWidth: 1 }}
                            errorMessage={formik.touched.mobileNumber && formik.errors.mobileNumber ? formik.errors.mobileNumber : undefined}
                            errorStyle={{
                                fontSize: 16,
                                right: 5,
                                fontFamily: appFonts.medium
                            }}
                            inputStyle={{ fontFamily: appFonts.medium }}
                            onFocus={() => {
                                setFocus((prev) => {
                                    let val = { ...prev }
                                    val.mobileNumber = true
                                    return val
                                })
                            }}
                            onBlur={() => {
                                setFocus((prev) => {
                                    let val = { ...prev }
                                    val.mobileNumber = false
                                    return val
                                })
                                formik.setFieldTouched('mobileNumber', true)
                            }}
                            value={formik.values.mobileNumber}
                            onChangeText={(text) => {
                                formik.setFieldValue('mobileNumber', text)
                            }}
                        />

                        <Button
                            title={"Sign up"}
                            titleStyle={{
                                color: appColors.light,
                                fontSize: 16,
                                fontFamily: appFonts.bold
                            }}
                            buttonStyle={{
                                backgroundColor: appColors.primary,
                                borderRadius: 5,
                                padding: 10,
                                marginBottom: 20
                            }}
                            onPress={() => {
                                formik.handleSubmit()
                            }}
                        />
                    </ScrollView>
                </View>
            </Animated.View>
        </View>
    )
}

export default SignUp

const signUpStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appColors.primary
    },
    header: {
        padding: 10,
        marginVertical: 20
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10
    },
    headerText: {
        fontFamily: appFonts.bold,
        color: appColors.light,
        fontSize: 26,
        flex: 1,
        textAlign: "center",
        marginRight: 30 // To offset the back button and keep text centered
    },
    body: {
        flex: 1,
        backgroundColor: appColors.light,
        borderTopRightRadius: 20,
        borderTopLeftRadius: 20,
        paddingHorizontal: 20
    },
    bodyText: {
        left: 10,
        fontSize: 18,
        fontFamily: appFonts.bold,
        color: appColors.grey
    },
})
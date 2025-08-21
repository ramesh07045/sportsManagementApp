import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Icon } from '@rneui/base'
import StudentHome from "../home/home";
import Profile from "../profile/profile";
import { appColors } from "../common/appColors";

const TabBar = () => {
    const Tab = createBottomTabNavigator()

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false
            }}
        >
            <Tab.Screen
                name="StudentHome"
                component={StudentHome}
                options={({ route }) => ({
                    tabBarIcon: ({ focused }) => {
                        return (
                            focused && route?.name == "StudentHome" ?
                                <Icon name="home-outline" type="material-community" size={30} color={appColors.primary} />
                                : <Icon name="home-outline" type="material-community" size={30} color={appColors.grey} />
                        )
                    },
                    tabBarShowLabel: false
                })}
            />
            <Tab.Screen
                name="Profile"
                component={Profile}
                options={({ route }) => ({
                    tabBarIcon: ({ focused }) => {
                        return (
                            focused && route?.name == "Profile" ?
                                <Icon name="account-outline" type="material-community" size={30} color={appColors.primary} />
                                : <Icon name="account-outline" type="material-community" size={30} color={appColors.grey} />
                        )
                    },
                    tabBarShowLabel: false
                })}
            />
        </Tab.Navigator>
    )
}

export default TabBar
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createStackNavigator } from "@react-navigation/stack";
import React, { useEffect, useState } from "react";
import { StatusBar } from "react-native";
import { useSelector } from "react-redux";

import Sidebar from "@/components/Sidebar";
import SplashScreen from "@/components/SplashScreen";
import OtpVerification from "@/screens/Auth/OtpVerification";
import Profile from "@/screens/Auth/ProfileName";
import SignUp from "@/screens/Auth/SignUp";
import Home from "@/screens/Home";
import EditProfile from "@/screens/User/EditProfile";
import ProfileScreen from "@/screens/User/UserProfile";

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const Screens = () => {
    const userData = useSelector((state) => state.user);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(false);
        };
        fetchData();
    }, [userData]);

    return loading ? (
        <SplashScreen />
    ) : (
        <React.Fragment>
            <StatusBar translucent backgroundColor={"transparent"} />
            <Drawer.Navigator drawerContent={Sidebar}>
                <Drawer.Screen name="_" options={{ headerShown: false }}>
                    {() => (
                        <Stack.Navigator
                            screenOptions={{ headerShown: false }}
                            initialRouteName={!userData?._id ? "Signup" : "Home"}
                        >
                            <Stack.Screen name="Signup" component={SignUp} />
                            <Stack.Screen name="ProfileName" component={Profile} />
                            <Stack.Screen name="OtpVerification" component={OtpVerification} />
                            <Stack.Screen name="Home" component={Home} />
                            <Stack.Screen name="Profile" component={ProfileScreen} />
                            <Stack.Screen name="EditProfile" component={EditProfile} />
                        </Stack.Navigator>
                    )}
                </Drawer.Screen>
            </Drawer.Navigator>
        </React.Fragment>
    );
};

export default Screens;

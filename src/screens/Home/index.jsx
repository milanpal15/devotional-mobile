import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React, { useEffect, useState } from "react";

import { BookIcon, CalendarIcon, FlowerIcon, OmIcon } from "@/assets/svgs";

import SplashScreen from "@/components/SplashScreen";
import { Div, Image } from "@/customComponents";

import Darshan from "./Darshan";
import MainPage from "./MainPage";
import Panchang from "./Panchang";
import Pujas from "./Pujas";

const Tab = createBottomTabNavigator();

const Home = () => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
    }, []);

    const OtherComponent = () => <React.Fragment />;

    return loading ? (
        <SplashScreen />
    ) : (
        <Tab.Navigator
            initialRouteName="Main"
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "black",
                tabBarLabelStyle: { bottom: 12, fontSize: 10 },
                tabBarIconStyle: { width: 30, top: -4 },
                tabBarStyle: {
                    elevation: 20,
                    height: 68,
                    backgroundColor: "#fcf6ea",
                    borderRadius: 12,
                    justifyContent: "center",
                    alignItems: "center",
                },
            }}
        >
            <Tab.Screen
                name="Darshan"
                component={Darshan}
                options={{
                    tabBarIcon: ({ focused }) => <OmIcon active={focused} />,
                }}
            />
            <Tab.Screen
                name="Pujas"
                component={Pujas}
                options={{
                    tabBarIcon: ({ focused }) => <FlowerIcon active={focused} />,
                }}
            />
            <Tab.Screen
                name="Main"
                component={MainPage}
                options={{
                    tabBarLabel: "",
                    tabBarIconStyle: { top: 0 },
                    tabBarIcon: () => (
                        <Div
                            marginTop={10}
                            padding={14}
                            justify={"center"}
                            align={"center"}
                            background={"white"}
                            shadow={"light"}
                            radius={50}
                            ratio={1}
                        >
                            <Image
                                width={36}
                                height={36}
                                resizeMode={"contain"}
                                source={require("@/assets/icons/icon.png")}
                            />
                        </Div>
                    ),
                }}
            />
            <Tab.Screen
                name="Panchang"
                component={Panchang}
                options={{
                    tabBarIcon: ({ focused }) => <CalendarIcon active={focused} />,
                }}
            />
            <Tab.Screen
                name="Gyan"
                component={OtherComponent}
                options={{
                    tabBarIcon: ({ focused }) => <BookIcon active={focused} />,
                }}
            />
        </Tab.Navigator>
    );
};

export default Home;

import React, { Component } from "react";
import { ActivityIndicator, Dimensions } from "react-native";

import { Div, Image, Stack } from "@/customComponents";
const { width: windowWidth, height: windowHeight } = Dimensions.get("window");

class SplashScreen extends Component {
    render() {
        return (
            <Stack wrapper>
                <Div align="center" justify="center">
                    <Image
                        width={windowWidth}
                        height={windowHeight * 0.75}
                        objectFit="contain"
                        source={require("@/assets/splash.png")}
                    />
                    <ActivityIndicator size="large" color="#fc9a00" />
                </Div>
            </Stack>
        );
    }
}

export default SplashScreen;

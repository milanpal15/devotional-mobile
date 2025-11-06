import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

import { Button, Div, Icon, Image, Input, Stack, Text } from "@/customComponents";
import { Colors, statusBarHeight } from "@/utils";

const OtpVerification = ({ navigation }) => {
    const inputRefs = useRef([]);

    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [timer, setTimer] = useState(30);

    useEffect(() => {
        inputRefs.current[0].focus();
    }, []);

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);

    const handleOtpChange = async (value, index) => {
        if (isNaN(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value !== "" && index < 5 && newOtp.join("").length < 6) return inputRefs.current[index + 1].focus();
        if (newOtp.join("").length === 6) {
            await AsyncStorage.setItem("otp", newOtp.join(""));
            navigation.navigate("ProfileName");
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.nativeEvent.key === "Backspace" && index > 0) {
            otp[index - 1] = "";
            const newOtp = [...otp];
            setOtp(newOtp);
            inputRefs.current[index - 1].focus();
        }
    };

    return (
        <Stack wrapper padding={16}>
            <BackgroundImage source={require("../../../assets/images/background.png")} />
            <Div gap={68}>
                <Button.Secondary
                    onPress={() => navigation.navigate("Signup")}
                    buttonContainerStyle={{ background: "#00000015", borderRadius: 35, width: 36, height: 36 }}
                >
                    <Icon name="octicons arrow-left" size={20} color={Colors.black} />
                </Button.Secondary>

                <Div gap={20}>
                    <Div gap={12}>
                        <Text size={22} color={Colors.black} weight={600}>
                            OTP Verification
                        </Text>
                        <Button.Link onPress={() => navigation.navigate("Signup")`1`}>
                            <Text>Change Phone Number?</Text>
                        </Button.Link>

                        <Div direction="row">
                            {otp.map((_, index) => (
                                <Input.Short
                                    key={index}
                                    maxLength={1}
                                    keyboardType="number-pad"
                                    value={otp[index]}
                                    ref={(el) => (inputRefs.current[index] = el)}
                                    onChangeText={(value) => handleOtpChange(value, index)}
                                    onKeyPress={(e) => handleKeyDown(e, index)}
                                />
                            ))}
                        </Div>
                    </Div>
                    <Div direction={timer > 0 ? "column" : "row"} gap={12} {...(timer === 0 && { align: "center" })}>
                        <Text color={Colors.muted} size={13}>
                            Didn't receive OTP?
                        </Text>

                        {timer > 0 ? (
                            <Text>
                                Retry after{" "}
                                <Text color={Colors.primary} weight={500}>
                                    {timer}
                                </Text>{" "}
                                seconds
                            </Text>
                        ) : (
                            <Button.Secondary
                                buttonContainerStyle={{ background: Colors.primary4 }}
                                onPress={() => setTimer(30)}
                            >
                                <Text color={Colors.primary} weight={500} size={12}>
                                    Resend OTP
                                </Text>
                            </Button.Secondary>
                        )}
                    </Div>
                </Div>
            </Div>
        </Stack>
    );
};

export default OtpVerification;

const BackgroundImage = styled(Image).attrs({
    resizeMode: "contain",
})`
    width: 140px;
    height: 140px;
    position: absolute;
    top: ${statusBarHeight}px;
    right: 0;
`;

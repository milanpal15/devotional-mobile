import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect } from "react";
import RBSheet from "react-native-raw-bottom-sheet";
import { useSelector } from "react-redux";
import styled from "styled-components";

import { Button, Checkbox, Div, Icon, Image, Input, Stack, Text } from "@/customComponents";
import { Colors, notification, numberRegex, statusBarHeight } from "@/utils";

const Auth = ({ navigation }) => {
    const actionSheetRef = React.useRef();
    const userData = useSelector((state) => state.user);

    const [number, setNumber] = React.useState("");
    const [sendUpdates, setSendUpdates] = React.useState(false);

    useEffect(() => {
        if (userData.loggedIn) navigation.navigate("Home");
    }, [userData]);

    const handleOtp = async () => {
        if (!numberRegex.test(number) && number.length < 10) return notification.info("Please enter valid number");
        else {
            await AsyncStorage.setItem("phoneNumber", number);
            navigation.navigate("OtpVerification");
        }
    };

    const onPress = () => actionSheetRef.current.open();

    return (
        <Stack wrapper padding={16}>
            <BackgroundImage source={require("@/assets/images/background.png")} />

            <Div gap={50} flex={1}>
                <Div direction="row" align={"center"} justify={"space-between"}>
                    <Image width={56} height={56} objectFit={"contain"} source={require("@/assets/icon.png")} />
                    <Button.Icon onPress={onPress} buttonContainerStyle={{ position: "relative", top: -4, right: 6 }}>
                        <Icon name="feather more-vertical" size={18} />
                    </Button.Icon>
                </Div>

                <Div flex={1} marginBottom={20} justify={"space-between"}>
                    <Div gap={16}>
                        <Div gap={12}>
                            <Text size={22} color={Colors.black} weight={600}>
                                Enter Phone Number
                            </Text>
                            <Div direction="row" gap={10}>
                                <Input.Short value="+91" editable={false} />
                                <Input
                                    flex={1}
                                    onChange={({ nativeEvent: { text: number } }) => {
                                        if (number.length <= 10) setNumber(number);
                                    }}
                                    autoFocus
                                    label={"Mobile Number"}
                                    keyboardType="number-pad"
                                    returnKeyType="done"
                                    value={number}
                                />
                            </Div>
                        </Div>
                        <Div direction="row" align="center" gap={0}>
                            <Checkbox
                                checkedColor={Colors.green}
                                containerStyle={{ padding: 0 }}
                                checked={sendUpdates}
                                onPress={() => setSendUpdates(!sendUpdates)}
                            />
                            <Text color={Colors.muted} size={13}>
                                Send Puja updates on Whatsapp
                            </Text>
                        </Div>
                    </Div>

                    <Div gap={16} align={"center"}>
                        <Button.Large onPress={() => handleOtp()}>
                            <Text color={Colors.white} weight={700}>
                                Get OTP
                            </Text>
                        </Button.Large>
                        <Text color={Colors.muted} size={13} text={"center"} width={280}>
                            By signing in, you agree to our &nbsp;
                            <Text color={Colors.secondary1} decoration={"underline"} size={13}>
                                Terms of use. Privacy & Cookie Policy
                            </Text>
                            &nbsp; and &nbsp;
                            <Text color={Colors.secondary1} decoration={"underline"} size={13}>
                                Content Policy
                            </Text>
                            .
                        </Text>
                    </Div>
                </Div>
            </Div>

            <ActionSheet
                ref={actionSheetRef}
                customModalProps={{ animationType: "slide", statusBarTranslucent: true }}
                customAvoidingViewProps={{ enabled: false }}
            >
                <Div gap={20}>
                    <Text size={16} weight={500}>
                        Sign In using:
                    </Text>
                    <Button.Secondary
                        icon={<Image source={require("@/assets/icons/google-icon.png")} width={20} height={20} />}
                        buttonContainerStyle={{ backgroundColor: Colors.tertiary }}
                        onPress={() => {}}
                    >
                        <Text color={Colors.black} weight={500}>
                            Sign In with Google
                        </Text>
                    </Button.Secondary>
                    <Button.Secondary
                        icon={"feather mail"}
                        buttonContainerStyle={{ backgroundColor: Colors.tertiary }}
                        onPress={() => {}}
                    >
                        <Text color={Colors.black} weight={500}>
                            Sign In with Email
                        </Text>
                    </Button.Secondary>
                </Div>
            </ActionSheet>
        </Stack>
    );
};
export default Auth;

const BackgroundImage = styled(Image).attrs({
    resizeMode: "contain",
})`
    width: 140px;
    height: 140px;
    position: absolute;
    top: ${statusBarHeight}px;
    right: 0;
`;

const ActionSheet = styled(RBSheet).attrs({
    customStyles: {
        wrapper: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
        },
        container: {
            padding: 20,
            height: "auto",
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
        },
        draggableIcon: {
            backgroundColor: "#000",
        },
    },
})``;

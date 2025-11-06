import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { BackHandler } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";

import Modal from "@/components/Modal";
import { Button, Div, Icon, Image, Input, Stack, Text } from "@/customComponents";
import useHandleNavigation from "@/hooks/useHandleNavigation";
import { userActions } from "@/reduxStore/user/sagas";
import { Colors, statusBarHeight } from "@/utils";

const Profile = ({ navigation }) => {
    const dispatch = useDispatch();
    useHandleNavigation(() => {
        setShowNotSignUpModal((prevState) => !prevState);
        return true;
    }, "Home");
    const userData = useSelector((state) => state.user);

    const [displayName, setDisplayName] = useState("");
    // eslint-disable-next-line no-unused-vars
    const [showNotSignUpModal, setShowNotSignUpModal] = useState(false);

    useEffect(() => {
        const backHandler = BackHandler.addEventListener("hardwareBackPress", () => {
            setShowNotSignUpModal(true);
        });
        return () => backHandler.remove();
    }, [userData]);

    const handleLogin = async () => {
        const phoneNumber = await AsyncStorage.getItem("phoneNumber");
        dispatch(userActions.loginUser({ phoneNumber, displayName }));
        navigation.reset({
            index: 0,
            routes: [{ name: "Home" }],
        });
    };

    return (
        <Stack wrapper padding={16}>
            <BackgroundImage source={require("@/assets/images/background.png")} />

            <Div gap={68} flex={1}>
                <Button.Secondary
                    onPress={() => setShowNotSignUpModal(true)}
                    buttonContainerStyle={{
                        background: "#00000015",
                        borderRadius: 35,
                        width: 36,
                        height: 36,
                    }}
                >
                    <Icon name="octicons arrow-left" size={20} color={Colors.black} />
                </Button.Secondary>

                <Div flex={1} marginBottom={20} justify={"space-between"}>
                    <Div gap={20}>
                        <Text size={22} color={Colors.black} weight={600}>
                            Your Profile Name
                        </Text>
                        <Input
                            focusable
                            keyboardType="default"
                            placeholder="Enter your full name"
                            onChangeText={(Text) => setDisplayName(Text)}
                            value={displayName}
                            editable={true}
                        />
                    </Div>
                    <Div gap={16}>
                        <Button.Link
                            buttonContainerStyle={{ width: "100%", alignItems: "center" }}
                            onPress={() => navigation.goBack()}
                        >
                            <Text weight={500}>Have an invite code?</Text>
                        </Button.Link>
                        <Button.Large onPress={handleLogin}>
                            <Text color={Colors.white} weight={700}>
                                Get Started
                            </Text>
                        </Button.Large>
                    </Div>
                </Div>
            </Div>

            <Modal visible={showNotSignUpModal} onClose={() => setShowNotSignUpModal(false)}>
                <Div gap={16}>
                    <Div gap={8}>
                        <Text color={Colors.black2} weight={500}>
                            Your Registration would not be saved
                        </Text>
                        <Text color={Colors.muted1} size={12}>
                            Are you sure ?
                        </Text>
                    </Div>
                    <Div direction="row">
                        <Button.Ghost onPress={() => setShowNotSignUpModal(false)} buttonContainerStyle={{ flex: 1 }}>
                            <Text weight={400} color={Colors.muted1} size={13}>
                                Cancel
                            </Text>
                        </Button.Ghost>
                        <Button onPress={() => navigation.goBack()} buttonContainerStyle={{ flex: 1 }}>
                            <Text color={Colors.white} size={13}>
                                Sure
                            </Text>
                        </Button>
                    </Div>
                </Div>
            </Modal>
        </Stack>
    );
};

export default Profile;

export const BackgroundImage = styled(Image).attrs({
    resizeMode: "contain",
})`
    width: 140px;
    height: 140px;
    position: absolute;
    top: ${statusBarHeight}px;
    right: 0;
`;

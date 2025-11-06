import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { ScrollView } from "react-native";
import { StatusBar } from "react-native";
import { Shadow } from "react-native-shadow-2";
import { useSelector } from "react-redux";

import { Button, Div, Icon, Input, Text } from "@/customComponents";
import { Colors, formatDate } from "@/utils";

const genderOptions = {
    male: "Male",
    female: "Female",
    others: "Others",
};

const EditProfile = ({ navigation }) => {
    const userData = useSelector((state) => state.user);

    const [formData, setFormData] = useState({
        displayName: userData.displayName,
        gender: userData.gender,
        dob: null,
        number: "+91" + userData.phoneNumber,
    });
    const [openModal, setOpenModal] = useState("");

    const handleFormDataChange = (key, value) => {
        setFormData((prevState) => ({ ...prevState, [key]: value }));
    };

    return (
        <ScrollView stickyHeaderIndices={[0]} style={{ backgroundColor: Colors.white }}>
            <Shadow distance={5} offset={[0, -2]}>
                <StatusBar barStyle="dark-content" translucent={false} />
                <Div
                    background={Colors.white}
                    direction={"row"}
                    align={"center"}
                    height={50}
                    width={"100%"}
                    paddingX={8}
                    gap={14}
                >
                    <Button.Secondary
                        onPress={() => navigation.goBack()}
                        buttonContainerStyle={{
                            borderRadius: 20,
                            width: 40,
                            height: 40,
                        }}
                    >
                        <Icon name="octicons arrow-left" size={20} color={Colors.black} />
                    </Button.Secondary>
                    <Text size={17} weight={500} flex={1}>
                        Edit Profile
                    </Text>
                </Div>
            </Shadow>
            <Div gap={18} padding={20} marginBottom={12}>
                <Input
                    label={"Name"}
                    value={formData.displayName}
                    onChangeText={(text) => handleFormDataChange("displayName", text)}
                />

                <Div gap={8}>
                    <Text size={14} weight={500} marginLeft={8}>
                        Choose Gender*
                    </Text>
                    <Div gap={6}>
                        {Object.keys(genderOptions)?.map((genderKey) => {
                            const isActive = formData?.gender === genderKey;
                            return (
                                <Button.Outlined
                                    key={genderKey}
                                    buttonContainerStyle={{
                                        background: isActive ? Colors.primary : Colors.transparent,
                                        padding: "9px 0",
                                    }}
                                    onPress={() => handleFormDataChange("gender", genderKey)}
                                    borderColor={isActive ? Colors.primary : Colors.gray}
                                >
                                    <Text color={isActive ? Colors.white : Colors.muted2} size={13} text="center">
                                        {genderOptions[genderKey]}
                                    </Text>
                                </Button.Outlined>
                            );
                        })}
                    </Div>
                </Div>

                <Div gap={8}>
                    <Text size={14} weight={500} marginLeft={8}>
                        Date of Birth
                    </Text>
                    <Button.Outlined
                        onPress={() => setOpenModal("DoB")}
                        buttonContainerStyle={{
                            width: 220,
                            padding: "9px 12px",
                            border: `1px solid ${Colors.gray}`,
                        }}
                        borderColor={Colors.gray}
                    >
                        <Div direction="row" justify="space-between" align="center">
                            <Div align="center" flex={1}>
                                <Text color={Colors.muted} size={13}>
                                    Set Date of Birth
                                </Text>
                            </Div>
                            <Icon name="materialcommunityicons calendar-month" size={24} color={Colors.grayActive} />
                        </Div>
                    </Button.Outlined>
                    {openModal === "DoB" && (
                        <DateTimePicker
                            display="spinner"
                            value={formData.dob ? new Date(formData.dob) : new Date()}
                            mode={"date"}
                            onChange={(value) => {
                                handleFormDataChange("dob", formatDate(value.nativeEvent.timestamp));
                                setOpenModal("");
                            }}
                        />
                    )}
                </Div>
                <Div>
                    <Text size={14} weight={500} marginLeft={8}>
                        Someting about you
                    </Text>
                    <Input multiline={true} numberOfLines={5} placeholder="Share something about yourself" />
                </Div>
                <Div>
                    <Text size={14} weight={500} marginLeft={8}>
                        Contact Number
                    </Text>
                    <Input value={formData.number} keyboardType="numeric" editable={false} />
                </Div>
                <Div>
                    <Text size={14} weight={500} marginLeft={8}>
                        Email
                    </Text>
                    <Input placeholder="Enter email" keyboardType="email-address" />
                </Div>
                <Div>
                    <Text size={14} weight={500} marginLeft={8}>
                        Address
                    </Text>
                    <Input multiline={true} numberOfLines={3} placeholder="Address Line" />
                </Div>
                <Div>
                    <Div gap={16}>
                        <Div direction="row" justify={"space-between"} align={"center"}>
                            <Input.Short keyboardType="numeric" width="48%" placeholder="Pin Code" />
                            <Input.Short width="48%" placeholder="City / District" />
                        </Div>
                        <Div direction="row" justify={"space-between"} align={"center"}>
                            <Input.Short width="48%" placeholder="State" />
                            <Input.Short width="48%" placeholder="Country" />
                        </Div>
                    </Div>
                </Div>
                <Div direction="row" justify="center" gap={8} align="center">
                    <Icon name="materialicons location-on" size={24} color={Colors.gray} />
                    <Text size={16} weight={400} color={Colors.primary}>
                        Current Location
                    </Text>
                </Div>
                <Button.Large>Update</Button.Large>
            </Div>
        </ScrollView>
    );
};

export default EditProfile;

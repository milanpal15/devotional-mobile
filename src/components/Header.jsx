import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native";
import { useSelector } from "react-redux";

import { OmIcon } from "@/assets/svgs";

import { Button, Div, Image, Text } from "@/customComponents";
import { Colors } from "@/utils";

const Header = () => {
    const navigation = useNavigation();
    const userData = useSelector((state) => state.user);
    return (
        <SafeAreaView>
            <Div padding="5px 20px" direction="row" justify="space-between">
                <Div direction="row" align="center" gap={10}>
                    <Div height={38} width={38} radius={19} style={{ borderWidth: 1.5, borderColor: "red" }}>
                        <Button.Icon
                            onPress={() => navigation.toggleDrawer()}
                            buttonContainerStyle={{ height: "36px", width: "36px", borderRadius: 18 }}
                        >
                            <Image
                                source={require("@/assets/icons/user.png")}
                                height={34}
                                width={34}
                                objectFit={"contain"}
                            />
                        </Button.Icon>
                    </Div>
                    <Div>
                        <Text size={14}>Namastey,</Text>
                        <Text size={16} weight={700}>
                            {userData?.displayName}
                        </Text>
                    </Div>
                </Div>
                <Div>
                    <Button.Ghost onPress={() => {}} buttonContainerStyle={{ padding: "10px" }}>
                        <OmIcon width="32px" height="32px" color={Colors.black} />
                    </Button.Ghost>
                </Div>
            </Div>
        </SafeAreaView>
    );
};

export default Header;

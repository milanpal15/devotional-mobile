import { useDispatch, useSelector } from "react-redux";

import { Button, Div, Icon, Image, Text } from "@/customComponents";
import { userActions } from "@/reduxStore/user/sagas";
import { Colors } from "@/utils";

const getSidebarMenu = (dispatch) => [
    {
        title: "",
        menuItems: [
            { icon: "materialcommunityicons file-document-edit-outline", title: "Posts" },
            { icon: "fontisto bell", title: "Notifications" },
        ],
    },
    {
        title: "Account",
        menuItems: [
            { icon: "ionicons language", title: "Change Language" },
            { icon: "fontawesome whatsapp", title: "Chat on Whatsapp" },
            { type: "menu-option", icon: "feather settings", title: "More Options" },
            { icon: "materialicons star-rate", title: "Rate Us" },
            {
                icon: "materialcommunityicons logout-variant",
                title: "Log Out",
                onPress: () => dispatch(userActions.logoutUser()),
            },
        ],
    },
];

const Sidebar = ({ navigation }) => {
    const userData = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const menus = getSidebarMenu(dispatch);

    return (
        <Div gap={12} padding={"20px 24px"} marginTop={16}>
            <Div gap={8}>
                <Button.ButtonBase onPress={() => navigation.navigate("Profile")}>
                    <Image source={require("@/assets/icons/user.png")} height={80} width={80} objectFit={"contain"} />
                </Button.ButtonBase>
                <Button.ButtonBase onPress={() => navigation.navigate("Profile")}>
                    <Div direction="row" align="center" gap={24}>
                        <Text size={22} weight={500}>
                            {userData.displayName}
                        </Text>
                        <Icon name="fontawesome5 external-link-alt" size={18} color={Colors.blue1} />
                    </Div>
                </Button.ButtonBase>
            </Div>
            <Div paddingY={20} gap={24}>
                {menus?.map(({ title, menuItems }, index) => {
                    return (
                        <Div key={index} gap={20}>
                            {title && (
                                <Div key={index}>
                                    <Text>{title}</Text>
                                </Div>
                            )}
                            {menuItems?.map((menuItem, index) => {
                                return (
                                    <Button.Ghost
                                        buttonContainerStyle={{ alignItems: "start", padding: "0 4px" }}
                                        key={index}
                                        onPress={menuItem?.onPress}
                                    >
                                        <Div direction="row" align="center" gap={16}>
                                            <Icon name={menuItem?.icon} size={24} color={Colors.black} />
                                            <Text size={15} color={Colors.grayActive}>
                                                {menuItem?.title}
                                            </Text>
                                        </Div>
                                    </Button.Ghost>
                                );
                            })}
                        </Div>
                    );
                })}
            </Div>
        </Div>
    );
};

export default Sidebar;

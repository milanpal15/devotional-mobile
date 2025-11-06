import React, { useState } from "react";
import CircularProgress from "react-native-circular-progress-indicator";
import { ScrollView } from "react-native-gesture-handler";
import { Defs, LinearGradient, Rect, Stop, Svg } from "react-native-svg";
import { SceneMap, TabView } from "react-native-tab-view";
import { useSelector } from "react-redux";
import styled from "styled-components";

import { Button, Div, Icon, Image, Text } from "@/customComponents";
import { statusBarHeight } from "@/utils";
import { Colors } from "@/utils/theme";

import PostsTab from "./Tabs/posts";

const progressValue = 7;

const PostsView = () => <PostsTab />;
const UtsavTvView = () => <PostsTab />;
const CommunitiesView = () => <PostsTab />;
const PujaBookingView = () => <PostsTab />;

const tabs = [
    { key: "posts", title: "Posts" },
    { key: "utsav_tv", title: "Utsav TV" },
    { key: "communities", title: "Communities" },
    { key: "puja_bookings", title: "Puja Bookings" },
];

const ProfileScreen = ({ navigation }) => {
    const userData = useSelector((state) => state.user);

    const [activeTabIndex, setActiveTabIndex] = useState(0);

    return (
        <Div position="relative">
            <Header>
                <Button.Secondary
                    onPress={() => navigation.goBack()}
                    buttonContainerStyle={{
                        borderRadius: 20,
                        width: 40,
                        height: 40,
                    }}
                >
                    <Icon name="octicons arrow-left" size={24} color={Colors.white} />
                </Button.Secondary>
            </Header>
            <ProfileContainer>
                <ProfileBackgroundContainer></ProfileBackgroundContainer>

                <UserDetailContainer>
                    <Div align="flex-end">
                        <Avatar source={require("@/assets/icons/user.png")} />
                        <Button.Icon
                            buttonContainerStyle={{
                                position: "relative",
                                bottom: 26,
                                left: 6,
                            }}
                        >
                            <Icon name="materialcommunityicons pencil-outline" size={20} color={Colors.black} />
                        </Button.Icon>
                    </Div>
                    <Div justify={"space-between"} align={"flex-end"} height={100}>
                        <Button.Secondary
                            buttonContainerStyle={{
                                background: Colors.white,
                                borderRadius: 25,
                                width: 34,
                                height: 34,
                                padding: 8,
                            }}
                        >
                            <Icon name="materialcommunityicons pencil-outline" size={15} color={Colors.black} />
                        </Button.Secondary>
                        <Div direction="row" align={"center"} justify={"flex-end"} gap={10}>
                            <Button.Outlined
                                buttonContainerStyle={{
                                    borderRadius: 20,
                                    width: 34,
                                    height: 34,
                                    padding: 8,
                                }}
                            >
                                <Icon name="fontawesome5 share-alt" size={15} color={Colors.muted} />
                            </Button.Outlined>
                            <Button.Outlined
                                onPress={() => navigation.navigate("EditProfile")}
                                buttonContainerStyle={{ padding: "5px 10px" }}
                                borderColor={Colors.black3}
                            >
                                <Text size={14} color={Colors.black3} text={"center"} weight={500}>
                                    Edit Profile
                                </Text>
                            </Button.Outlined>
                        </Div>
                    </Div>
                </UserDetailContainer>

                <Div gap={16} paddingX={16}>
                    <Div gap={8}>
                        <Text size={24} color={Colors.black} weight={600}>
                            {userData?.displayName || "Name"}
                        </Text>
                        <Div direction="row" gap={12}>
                            <StatisticTab label={"Visitors"} />
                            <StatisticTab label={"Followers"} />
                            <StatisticTab label={"Likes"} />
                        </Div>
                    </Div>

                    <ProgressContainer>
                        <CircularProgress
                            value={progressValue}
                            radius={30}
                            inActiveStrokeColor={Colors.gray3}
                            activeStrokeColor={Colors.primary}
                            inActiveStrokeOpacity={0.7}
                            progressValueColor={Colors.white}
                            valueSuffix={"%"}
                            progressValueFontSize={14}
                            inActiveStrokeWidth={5}
                            activeStrokeWidth={5}
                            valueSuffixStyle={{ marginLeft: progressValue > 9 ? 0 : -4 }}
                        />
                        <Div gap={0}>
                            <Text size={18} weight={600} color={Colors.white}>
                                Profile Completion
                            </Text>
                            <Text size={12} color={Colors.white}>
                                Tap to make it 100%
                            </Text>
                        </Div>
                    </ProgressContainer>
                </Div>

                <TabView
                    navigationState={{ index: activeTabIndex, routes: tabs }}
                    renderTabBar={(props) => (
                        <RenderTabView
                            activeTabIndex={activeTabIndex}
                            setActiveTabIndex={setActiveTabIndex}
                            {...props}
                        />
                    )}
                    renderScene={SceneMap({
                        posts: PostsView,
                        utsav_tv: UtsavTvView,
                        communities: CommunitiesView,
                        puja_bookings: PujaBookingView,
                    })}
                    onIndexChange={setActiveTabIndex}
                />
            </ProfileContainer>
        </Div>
    );
};

export default ProfileScreen;

const StatisticTab = ({ label, value }) => {
    return (
        <Div direction="row" align={"center"} padding={"6px 12px"} background={Colors.gray3} radius={8}>
            <Text weight={500} color={Colors.black4} size={12}>
                {value || "--"}
            </Text>
            <Text color={Colors.muted2} size={11}>
                {label}
            </Text>
        </Div>
    );
};

const ProfileBackgroundContainer = ({ children }) => {
    return (
        <ProgressBackgroundGradient>
            <Div height={200}>{children}</Div>
        </ProgressBackgroundGradient>
    );
};

const ProgressContainer = ({ children }) => {
    return (
        <ProgressGradient>
            <Div direction="row" gap={16} align="center" padding={"12px 20px"}>
                {children}
            </Div>
        </ProgressGradient>
    );
};

const RenderTabView = ({ navigationState, activeTabIndex, setActiveTabIndex }) => {
    return (
        <TabConatiner>
            <Div direction="row" gap={24}>
                {navigationState.routes.map((route, index) => {
                    const isActive = index === activeTabIndex;
                    return (
                        <Button.Ghost key={index} onPress={() => setActiveTabIndex(index)}>
                            <Text size={14} weight={500} color={isActive ? Colors.secondary : Colors.gray1}>
                                {route.title}
                            </Text>
                        </Button.Ghost>
                    );
                })}
            </Div>
        </TabConatiner>
    );
};

const ProfileContainer = styled(ScrollView)`
    background: ${Colors.white};
`;

const Header = styled(Div)`
    position: absolute;
    background: transparent;
    z-index: 100;
    top: ${statusBarHeight}px;
    left: 10px;
`;

const UserDetailContainer = styled(Div)`
    padding: 0 12px 0 16px;
    flex-direction: row;
    bottom: 50px;
    margin-bottom: -72px;
    justify-content: space-between;
    position: relative;
`;

const Avatar = styled(Image)`
    height: 100px;
    width: 100px;
    border: 5px solid ${Colors.white};
    border-radius: 50px;
    background-color: white;
`;

const ProgressBackgroundGradient = ({ children }) => (
    <Svg width="100%" height={200}>
        <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={Colors.gray2} stopOpacity="1" />
                <Stop offset="1" stopColor={Colors.gray3} stopOpacity="1" />
            </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
        {children}
    </Svg>
);

const ProgressGradient = ({ children }) => (
    <Svg width="100%" style={{ elevation: 5 }}>
        <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor={Colors.blue} stopOpacity="1" />
                <Stop offset="1" stopColor={Colors.secondary} stopOpacity="1" />
            </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" rx="10" fill="url(#grad)" />
        {children}
    </Svg>
);

const TabConatiner = styled(ScrollView).attrs({ horizontal: true, showsHorizontalScrollIndicator: false })`
    margin: 16px 20px 8px;
    overflow: hidden;
`;

import React from "react";
import { Dimensions, SafeAreaView, ScrollView } from "react-native";
import { FlatList } from "react-native";

import Header from "@/components/Header";
import { Colors } from "@/utils";

const { Div, Text, Image, Input, Icon, Button } = require("@/customComponents");

const { width } = Dimensions.get("window");
const Pujas = () => {
    const [isFocused, setIsFocused] = React.useState(0);
    const tabMenu = [
        { icon: require("@/assets/icons/puja-seva.png"), title: "Puja Seva" },
        { icon: require("@/assets/icons/bhet.png"), title: "Bhet" },
        { icon: require("@/assets/icons/your-pujas.png"), title: "Your Pujas" },
    ];
    const articles = [
        { type: "tab" },
        { type: "search-bar" },
        {
            // eslint-disable-next-line max-len
            image: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Shri Hanuman Garhi - Puja for Removing Obstacles",
            specials: "Sat 31 Aug, 2024 - Shani Pradosh Vrat",
            location: "Hanumangarhi Mandir, Ayodhya",
            bookings: "7.8K+",
        },
        {
            // eslint-disable-next-line max-len
            image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Jejuri Khandoba Temple - Puja for a Successful Marriage",
            specials: "Sun 01 Sep, 2024 - Masik Shivratri",
            location: "Jejuri Khandoba Temple",
            bookings: "3.7K+",
        },
        {
            // eslint-disable-next-line max-len
            image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Jyotiba Temple Kolhapur- Puja for Good Health & Wealth",
            specials: "Sun 01 Sep, 2024 - Masik Shivratri",
            location: "Jyotiba Temple, Kolhapur",
            bookings: "32+",
        },
        {
            // eslint-disable-next-line max-len
            image: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Pashupatinath Mandir Haridwar - Prem Vivaah Vishesh Puja",
            specials: "Sun 01 Sep, 2024 - Masik Shivratri",
            location: "Pashupatinath Mandir Haridwar",
            bookings: "1.4K+",
        },
        {
            // eslint-disable-next-line max-len
            image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Rin Mukteshwar Mahadev Nashik - Panchamrit Abhishek Visesh Puja",
            specials: "Sun 01 Sep, 2024 - Masik Shivratri",
            location: "Rin Mukteshwar Mahadev, Nashik",
            bookings: "44+",
        },
    ];

    const renderItem = ({ item, index }) => {
        if (item.type === "tab") {
            return <Tab isFocused={isFocused} setIsFocused={setIsFocused} tabMenu={tabMenu} />;
        }
        if (item.type === "search-bar") {
            return (
                <Div marginTop={10}>
                    <SearchBar />
                </Div>
            );
        }

        return (
            <Div padding="16px 18px" gap={20}>
                <Div
                    key={index}
                    borderRadius={16}
                    backgroundColor={Colors.white}
                    style={{
                        elevation: 6,
                        shadowColor: Colors.grayActive,
                    }}
                >
                    <Div>
                        <Image
                            source={{ uri: item.image }}
                            height={220}
                            resizeMode="cover"
                            overflow="hidden"
                            style={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
                        />
                    </Div>
                    <Div padding="0 10px">
                        <Div>
                            <Text size={20} weight={600}>
                                {item.title}
                            </Text>
                        </Div>
                        <Div>
                            <Div direction="row">
                                <Div>
                                    <Icon name="materialicons calendar-month" size={20} color={Colors.secondary} />
                                </Div>
                                <Div>
                                    <Text color={Colors.secondary}>{item.specials}</Text>
                                </Div>
                            </Div>
                            <Div direction="row">
                                <Div>
                                    <Icon name="ionicons bonfire" size={20} color={Colors.secondary} />
                                </Div>
                                <Div>
                                    <Text color={Colors.secondary}>{item.location}</Text>
                                </Div>
                            </Div>
                        </Div>
                    </Div>
                    <Div
                        direction="row"
                        justify="space-between"
                        align="center"
                        padding="6px 10px"
                        borderTopWidth={0.5}
                        borderColor={Colors.gray}
                    >
                        <Div>
                            <Text color={Colors.muted}>{item.bookings} devotees have booked</Text>
                        </Div>
                        <Div>
                            <Button
                                buttonContainerStyle={{
                                    height: 36,
                                    width: 120,
                                }}
                            >
                                <Text size={17} color={Colors.white} weight="bold">
                                    {isFocused === 0 ? "Book Puja" : "Offer Bhet"}
                                </Text>
                            </Button>
                        </Div>
                    </Div>
                </Div>
            </Div>
        );
    };

    return (
        <SafeAreaView style={{ paddingTop: 24, backgroundColor: Colors.white }} flex={1}>
            <Div backgroundColor={Colors.white} flex={1}>
                {isFocused === 2 ? (
                    <React.Fragment>
                        <Header />
                        <Tab isFocused={isFocused} setIsFocused={setIsFocused} tabMenu={tabMenu} />
                        <Div justify="center" align="center">
                            <ScrollView>
                                <Image
                                    source={require("@/assets/images/empty.png")}
                                    width={300}
                                    height={300}
                                    resizeMode="contain"
                                />
                                <Text color={Colors.grayInactive} text="center">
                                    No Puja Bookings Yet
                                </Text>
                            </ScrollView>
                        </Div>
                    </React.Fragment>
                ) : (
                    <FlatList
                        data={articles}
                        renderItem={renderItem}
                        keyExtractor={(_, index) => index.toString()}
                        stickyHeaderIndices={[1]}
                        ListHeaderComponent={
                            <Div padding="0 0 4px 0">
                                <Header />
                            </Div>
                        }
                    />
                )}
            </Div>
        </SafeAreaView>
    );
};

export default Pujas;

const Tab = ({ isFocused, setIsFocused, tabMenu }) => {
    return (
        <Div
            direction="row"
            align="center"
            justify="space-between"
            gap={"0"}
            borderBottomWidth={1}
            borderColor={Colors.gray3}
        >
            {tabMenu?.map((tabItem, index) => {
                return (
                    <Button.TabButtonContainer style={{ flex: 1 }} key={index} onPress={() => setIsFocused(index)}>
                        <Div
                            justify="center"
                            align="center"
                            padding="4px 0 8px 0"
                            gap={6}
                            borderBottomWidth={2}
                            background={Colors.white}
                            borderColor={isFocused === index ? Colors.secondary : Colors.transparent}
                            width={width / 3}
                        >
                            <Image source={tabItem?.icon} height="28px" width="28px" objectFit="contain" />
                            <Text weight={600} color={isFocused === index ? Colors.black : Colors.muted} size={12}>
                                {tabItem?.title}
                            </Text>
                        </Div>
                    </Button.TabButtonContainer>
                );
            })}
        </Div>
    );
};

const SearchBar = () => {
    return (
        <Div padding="0 16px" width="100%" height={48}>
            <Input placeholder="Search for Puja or Temple..." height={48} radius="16px" />
            <Button.Icon buttonContainerStyle={{ position: "relative", right: width - 700, bottom: 10 }}>
                <Icon name="antdesign search1" size={24} color={Colors.gray} />
            </Button.Icon>
        </Div>
    );
};

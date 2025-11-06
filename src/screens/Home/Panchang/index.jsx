/* eslint-disable max-len */
import React from "react";
import { Animated, Dimensions, SafeAreaView } from "react-native";
import { FlatList } from "react-native";
import styled from "styled-components";

import Header from "@/components/Header";
import { Colors } from "@/utils";

const { Div, Text, Image, Button } = require("@/customComponents");

const { width } = Dimensions.get("window");
const Panchang = () => {
    const articles = [
        {
            title: "Jyotiba Temple Kolhapur- Puja for Good Health & Wealth",
            start: "Sun 01 Sep, 2024 - Masik Shivratri",
            end: "Sun 01 Sep, 2024 - Masik Shivratri",
            Pujas: [
                {
                    image: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Shri Hanuman Garhi - Puja for Removing Obstacles",
                },
                {
                    image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Jejuri Khandoba Temple - Puja for a Successful Marriage",
                },
                {
                    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Jyotiba Temple Kolhapur- Puja for Good Health & Wealth",
                },
                {
                    image: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Pashupatinath Mandir Haridwar - Prem Vivaah Vishesh Puja",
                },
                {
                    image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Rin Mukteshwar Mahadev Nashik - Panchamrit Abhishek Visesh Puja",
                },
            ],
        },
        {
            title: "Jyotiba Temple Kolhapur- Puja for Good Health & Wealth",
            start: "Sun 01 Sep, 2024 - Masik Shivratri",
            end: "Sun 01 Sep, 2024 - Masik Shivratri",
        },
        {
            title: "Jyotiba Temple Kolhapur- Puja for Good Health & Wealth",
            start: "Sun 01 Sep, 2024 - Masik Shivratri",
            end: "Sun 01 Sep, 2024 - Masik Shivratri",
            Pujas: [
                {
                    image: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Shri Hanuman Garhi - Puja for Removing Obstacles",
                },
                {
                    image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Jejuri Khandoba Temple - Puja for a Successful Marriage",
                },
                {
                    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Jyotiba Temple Kolhapur- Puja for Good Health & Wealth",
                },
                {
                    image: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Pashupatinath Mandir Haridwar - Prem Vivaah Vishesh Puja",
                },
                {
                    image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
                    title: "Rin Mukteshwar Mahadev Nashik - Panchamrit Abhishek Visesh Puja",
                },
            ],
        },
        {
            image: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Pashupatinath Mandir Haridwar - Prem Vivaah Vishesh Puja",
        },
        {
            image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Rin Mukteshwar Mahadev Nashik - Panchamrit Abhishek Visesh Puja",
        },
    ];

    const renderCards = ({ item, index }) => {
        return (
            <Div width={width / 1.5} style={{ height: "100%" }} padding="16px 18px">
                <Div key={index} borderRadius={16}>
                    <Div>
                        <Image
                            source={{ uri: item.image }}
                            height={200}
                            resizeMode="cover"
                            style={{ borderRadius: 16 }}
                        />
                    </Div>
                    <Div padding="0 10px">
                        <Text numberOfLines={2} ellipsizeMode="tail" size={18} weight={600}>
                            {item.title}
                        </Text>
                    </Div>
                    <Div direction="row" align="center" padding="6px 0px">
                        <Button
                            buttonContainerStyle={{
                                height: 36,
                                width: "100%",
                            }}
                        >
                            <Text size={17} color={Colors.white} weight="bold">
                                Book Puja
                            </Text>
                        </Button>
                    </Div>
                </Div>
            </Div>
        );
    };

    const renderItem = ({ item, index }) => {
        return (
            <React.Fragment>
                <Container key={index} backgroundColor={Colors.white}>
                    <Div direction="row" gap={16}>
                        <Div align="center" width={60}>
                            <Month>SEP</Month>
                            <Day>06</Day>
                        </Div>
                        <Div>
                            <Title>Hartalika Teej</Title>
                            <Details>
                                Trithiya Tithi Begins - 12:21 on Sep 05,{"\n"}
                                2024{"\n"}
                                Trithiya Tithi Ends - 15:01 on Sep 06,{"\n"}
                                2024
                            </Details>
                        </Div>
                    </Div>
                    <Div>
                        {item.Pujas && (
                            <FlatList
                                horizontal
                                data={item.Pujas}
                                contentContainerStyle={{ paddingLeft: 54 }}
                                renderItem={renderCards}
                                keyExtractor={(_, index) => index.toString()}
                            />
                        )}
                    </Div>
                </Container>
            </React.Fragment>
        );
    };

    return (
        <SafeAreaView style={{ paddingTop: 30, backgroundColor: Colors.white }} flex={1}>
            <Div backgroundColor={Colors.white} flex={1}>
                <FlatList
                    data={articles}
                    renderItem={renderItem}
                    keyExtractor={(_, index) => index.toString()}
                    ListHeaderComponent={
                        <Div padding="0 0 4px 0">
                            <Header />
                        </Div>
                    }
                />
            </Div>
        </SafeAreaView>
    );
};

const Container = styled(Animated.View)`
    flex-direction: column;
    padding: 8px;
    gap: 20px;
`;
const Month = styled(Text)`
    font-size: 16px;
    font-weight: 400;
`;
const Day = styled(Text)`
    font-size: 32px;
    line-height: 40px;
    color: #ff5757;
`;
const Title = styled(Text)`
    font-size: 20px;
`;
const Details = styled(Text)`
    color: ${Colors.grayInactive};
`;

export default Panchang;

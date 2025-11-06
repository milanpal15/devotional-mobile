import React from "react";
import { Animated, Dimensions, ScrollView, StatusBar } from "react-native";
import { useSelector } from "react-redux";
import styled from "styled-components";

import Header from "@/components/Header";
import TextDivider from "@/components/TextDivider";
import { Div, Icon, Image, Stack, Text } from "@/customComponents";
import ImageCarousel from "@/customComponents/Carousel";
import { Colors } from "@/utils";
import { articles, types } from "@/utils/articles";

const { width } = Dimensions.get("window");
const { height } = Dimensions.get("window");

const HomePage = ({ navigation }) => {
    const scrollX = React.useRef(new Animated.Value(0)).current;
    // const loggedIn = useSelector((state) => state.user.loggedIn);
    // if (!loggedIn) navigation.navigate("Signup");
    return (
        <Stack>
            <StatusBar barStyle="dark-content" />
            <ScrollView backgroundColor={Colors.white}>
                <Header />
                <Div gap={20}>
                    <ImageCarousel images={articles.images} />
                    <Div padding={20}>
                        <TextDivider text={"Solve your Problems"} divider={<Divider />} />
                        <Div flexDirection="row" justify="center" wrap="wrap">
                            {types.map((data, index) => (
                                <Div align="center" width="30%" gap={0} key={`${index}-${data.images}`}>
                                    <Image
                                        source={{ uri: data.images }}
                                        style={{
                                            width: 90,
                                            height: 90,
                                            resizeMode: "cover",
                                            borderRadius: 50,
                                        }}
                                    />
                                    <Text>{data.title}</Text>
                                </Div>
                            ))}
                        </Div>
                    </Div>
                </Div>
                <Div paddingBottom={20} paddingTop={0}>
                    <TextDivider text={"Utsav TV"} divider={<Divider />} />
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        decelerationRate={0}
                        scrollEventThrottle={8}
                        contentContainerStyle={{
                            paddingHorizontal: 10,
                        }}
                        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
                            useNativeDriver: false,
                        })}
                    >
                        {articles.images.map((imageUrl, index) => (
                            <Div key={`${index}-${imageUrl}`} width={width * 0.4} height={width / 1.4} paddingX={8}>
                                <Image
                                    source={{ uri: imageUrl }}
                                    width={width - 450}
                                    height={height - 550}
                                    objectFit="cover"
                                    overflow="hidden"
                                    borderRadius={20}
                                />
                            </Div>
                        ))}
                    </ScrollView>
                </Div>

                <Div padding={10} paddingTop={0}>
                    <TextDivider text={"Utsav Blogs"} divider={<Divider />} />

                    <Div paddingX="8px">
                        {articles.images.map((img, index) => (
                            <Div key={`${index}-${img}`}>
                                <Image
                                    source={{ uri: img }}
                                    width={width - 40}
                                    height={height - 550}
                                    objectFit="cover"
                                    borderRadius={20}
                                    overflow="hidden"
                                />
                                <Text size={16} color={Colors.black} weight={500}>
                                    {articles.title}
                                </Text>
                                <Div direction="row" align="center">
                                    <Image
                                        source={{ uri: img }}
                                        width={30}
                                        height={30}
                                        objectFit="cover"
                                        borderRadius={50}
                                        overflow="hidden"
                                    />
                                    <Text>Saswata Saha</Text>
                                    <Icon name="octicons dot-fill" size={8} />
                                    <Text>5 min read</Text>
                                </Div>
                            </Div>
                        ))}
                    </Div>
                </Div>
            </ScrollView>
        </Stack>
    );
};

export default HomePage;

const Divider = styled(Image).attrs({
    source: require("@/assets/images/title-decoration-divider.png"),
})`
    resizemode: contain;
    height: 24px;
    flex: 1;
    opacity: 0.4;
    max-width: 80px;
`;

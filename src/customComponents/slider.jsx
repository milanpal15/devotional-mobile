import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";
import { TouchableOpacity } from "react-native";
import styled from "styled-components/native";

import Div from "./Div";
import Text from "./Text";

const IMAGE_SIZE = 80;
const ITEM_WIDTH = IMAGE_SIZE + 20;

const ImageCarousel = ({ images, onPress }) => {
    const scrollX = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const totalWidth = images.length * ITEM_WIDTH;
        const scrollAnimation = Animated.timing(scrollX, {
            toValue: -totalWidth,
            duration: images.length * 1200, // 1 seconds per image
            useNativeDriver: true,
            easing: Animated.linear,
        });

        const loopAnimation = Animated.loop(scrollAnimation);
        loopAnimation.start();

        return () => {
            loopAnimation.stop();
        };
    }, [scrollX, images.length]);

    const renderItem = (item, index) => {
        const inputRange = [(index - 1) * ITEM_WIDTH, index * ITEM_WIDTH, (index + 1) * ITEM_WIDTH];

        const translateX = scrollX.interpolate({
            inputRange,
            outputRange: [0, 0, -ITEM_WIDTH],
        });

        return (
            <Animated.View
                key={index}
                style={{
                    width: ITEM_WIDTH,
                    transform: [{ translateX }],
                }}
            >
                <TouchableOpacity onPress={() => onPress(item, index)}>
                    <Div gap={10}>
                        <CardContainer>
                            <ImageContainer>
                                <RoundImage source={{ uri: item.image }} />
                                {item.mostOffered && <MostOfferedBadge>Most Offered</MostOfferedBadge>}
                            </ImageContainer>
                            <PriceContainer>
                                <Price>₹{item.price}</Price>
                            </PriceContainer>
                        </CardContainer>
                        <Title numberOfLines={2} ellipsizeMode="tail">
                            {item.title}
                        </Title>
                    </Div>
                </TouchableOpacity>
            </Animated.View>
        );
    };

    return (
        <Container>
            <Animated.View
                style={{
                    flexDirection: "row",
                    width: images.length * ITEM_WIDTH * 2,
                    transform: [{ translateX: scrollX }],
                }}
            >
                {images.map(renderItem)}
                {images.map(renderItem)}
            </Animated.View>
        </Container>
    );
};

const Container = styled.View`
    overflow: hidden;
    height: ${IMAGE_SIZE + 50}px;
`;

const CardContainer = styled.View`
    align-items: center;
    margin-horizontal: 10px;
`;

const ImageContainer = styled.View`
    position: relative;
`;

const RoundImage = styled.Image`
    width: ${IMAGE_SIZE}px;
    height: ${IMAGE_SIZE}px;
    border-radius: ${IMAGE_SIZE / 2}px;
`;

const PriceContainer = styled.View`
    background-color: rgba(0, 0, 0, 0.5);
    padding: 2px 6px;
    border-radius: 8px;
    position: absolute;
    bottom: -10px;
`;

const Price = styled.Text`
    color: white;
    font-size: 12px;
    font-weight: bold;
`;

const MostOfferedBadge = styled.Text`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    background-color: #fc9a00;
    color: white;
    padding: 2px 4px;
    border-top-left-radius: ${IMAGE_SIZE / 2}px;
    border-top-right-radius: ${IMAGE_SIZE / 2}px;
    font-size: 10px;
    font-weight: bold;
    text-align: center;
`;

const Title = styled(Text)`
    font-size: 12px;
`;

export default ImageCarousel;

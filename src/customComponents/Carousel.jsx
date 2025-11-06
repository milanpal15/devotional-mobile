import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, FlatList, Image } from "react-native";

import Div from "./Div";

const { width: windowWidth } = Dimensions.get("window");
const { height } = Dimensions.get("window");

const ImageCarousel = ({ images }) => {
    const imageWidth = windowWidth - 38;
    const imageHeight = height - 560;
    const scrollX = useRef(new Animated.Value(0)).current;
    const flatListRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => {
            if (flatListRef.current) {
                const currentIndex = Math.floor(scrollX._value / imageWidth);
                const nextIndex = (currentIndex + 1) % images.length;

                flatListRef.current.scrollToIndex({
                    index: nextIndex,
                    animated: true,
                });
                scrollX.setValue(nextIndex * imageWidth);
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [scrollX, images.length]);

    const RenderImage = React.memo(({ img, index }) => (
        <Div
            key={`${index}-${img}`}
            style={{
                width: windowWidth,
                height: imageHeight,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <Image
                source={{ uri: img }}
                resizeMode="cover"
                style={{
                    width: imageWidth,
                    height: imageHeight,
                    overflow: "hidden",
                    borderRadius: 20,
                }}
            />
        </Div>
    ));

    // const dotPosition = Animated.divide(scrollX, imageWidth);
    return (
        <Div>
            <Div paddingY={6}>
                <FlatList
                    ref={flatListRef}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                    decelerationRate={0}
                    snapToAlignment="center"
                    onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
                        useNativeDriver: false,
                    })}
                    data={images}
                    renderItem={({ item, index }) => <RenderImage img={item} index={index} />}
                    keyExtractor={(item, index) => index.toString()}
                />
            </Div>
            <Div direction="row" justify="center" align="center">
                {images.map((_, index) => {
                    const inputRange = [(index - 0.5) * imageWidth, index * imageWidth, (index + 0.5) * imageWidth];

                    const backgroundColor = scrollX.interpolate({
                        inputRange,
                        outputRange: ["rgba(0, 0, 0, 0.3)", "rgb(252, 154, 0)", "rgba(0, 0, 0, 0.3)"],
                        extrapolate: "clamp",
                    });

                    const scale = scrollX.interpolate({
                        inputRange,
                        outputRange: [1, 1.5, 1],
                        extrapolate: "clamp",
                    });

                    return (
                        <Animated.View
                            key={`dot-${index}`}
                            style={[
                                {
                                    width: 8,
                                    height: 8,
                                    borderRadius: 4,
                                    marginHorizontal: 6,
                                },
                                { backgroundColor, transform: [{ scale }] },
                            ]}
                        />
                    );
                })}
            </Div>
        </Div>
    );
};

export default ImageCarousel;

import React from "react";
import { ScrollView } from "react-native";
import RBSheet from "react-native-raw-bottom-sheet";
import styled from "styled-components";

import Slider from "@/customComponents/slider";
import { Colors } from "@/utils";

import Button from "./Button";
import Div from "./Div";
import Image from "./Image";
import Text from "./Text";

import { Stack } from ".";

const Video = ({ images, title }) => {
    const actionSheetRef = React.useRef();
    const onPress = () => actionSheetRef.current.open();
    return (
        <React.Fragment>
            <Div width={"100%"} height={"auto"} padding={10}>
                <Image width={"100%"} source={require("@/assets/images/empty.png")} />
                <Title>{title}</Title>
                {/* <VideoPlayer
                source={source}
                style={{ width: "100%", height: "100%" }}
            /> */}
                <Slider onPress={onPress} images={images} />
            </Div>
            <ActionSheet
                ref={actionSheetRef}
                customModalProps={{ animationType: "slide", statusBarTranslucent: true }}
                customAvoidingViewProps={{ enabled: false }}
                closeOnDragDown={true}
                dragFromTopOnly={false}
                height={"700"}
            >
                <Stack>
                    <ScrollView>
                        <Div gap={20}>
                            <Text size={16} weight={500}>
                                Offer Bhet at Badda Ganpati Ujjain
                            </Text>
                            {images.map((item, index) => (
                                <Div direction="row" key={index}>
                                    <Div width={"60%"}>
                                        <Text color={Colors.black} weight={500}>
                                            {item.title}
                                        </Text>
                                        <Text>
                                            {item?.description?.length > 50
                                                ? `${item?.description.slice(0, 50)}...`
                                                : item.description}
                                        </Text>
                                        <Text>Rs. {item.price}/-</Text>
                                    </Div>
                                    <Div width={"40%"}>
                                        <Image height={100} source={{ uri: item.image }} />

                                    </Div>
                                </Div>
                            ))}
                        </Div>
                    </ScrollView>
                </Stack>
            </ActionSheet>
        </React.Fragment>
    );
};

const ActionSheet = styled(RBSheet).attrs({
    customStyles: {
        wrapper: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
        },
        container: {
            padding: 20,
            height: "90%",
            borderTopLeftRadius: 10,
            borderTopRightRadius: 10,
        },
        draggableIcon: {
            backgroundColor: "#000",
            width: 70,
            height: 100,
        },
    },
})``;

const Title = styled(Text)`
    font-size: 20px;
    font-weight: 600;
    background: grey;
    padding: 10px;
`;

export default Video;

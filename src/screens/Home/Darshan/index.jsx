/* eslint-disable max-len */
import React from "react";
import { SafeAreaView, ScrollView } from "react-native";
import { Icon } from "react-native-elements";
import styled from "styled-components/native";

import { Div, Image, Stack, Text } from "@/customComponents";
import Video from "@/customComponents/Video";
import { Colors } from "@/utils";

const Darshan = () => {
    const images = [
        {
            image: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Shri Hanuman Garhi - Puja for Removing Obstacles",
            price: "51",
            description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident adipisci quos rerum, in eum autem fuga cupiditate sequi placeat soluta neque perspiciatis, !",
            mostOffered: true,
        },
        {
            image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Jejuri Khandoba Temple - Puja for a Successful Marriage",
            price: "32",
            description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident adipisci quos rerum, in eum autem fuga cupiditate sequi placeat soluta neque perspiciatis, !",
            mostOffered: false,
        },
        {
            image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Jyotiba Temple Kolhapur- Puja for Good Health & Wealth",
            price: "66",
            mostOffered: true,
        },
        {
            image: "https://images.unsplash.com/photo-1458819714733-e5ab3d536722?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Pashupatinath Mandir Haridwar - Prem Vivaah Vishesh Puja",
            price: "51",
            description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident adipisci quos rerum, in eum autem fuga cupiditate sequi placeat soluta neque perspiciatis, !",
            mostOffered: false,
        },
        {
            image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80",
            title: "Rin Mukteshwar Mahadev Nashik - Panchamrit Abhishek Visesh Puja",
            price: "51",
            description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident adipisci quos rerum, in eum autem fuga cupiditate sequi placeat soluta neque perspiciatis, !",
            mostOffered: false,
        },
    ];

    return (
        <Stack>
            <ScrollView>
                <Video images={images} title={"Mayapati Hanuman Mandir, Ujjain"} />
                <MantraContainer>
                    <DecorationShabad source={require("../../../assets/images/decorationShabad.png")} />
                    <ShabadText color={"#ff5757"} size={16}>
                        || Mantra for Today ||
                    </ShabadText>
                    <Text size={20}>"Om Gan Ganpataye Namah."</Text>
                    <DecorationShabad marginTop={10} source={require("../../../assets/images/decorationShabad.png")} />
                    <WhatsappIcon source={require("../../../assets/images/whatsappIcon.png")} />
                </MantraContainer>
                <Days>
                    <Background background={"transparent"}>
                        <BackgroundImage source={require("../../../assets/images/background.png")} />
                    </Background>
                    <Div
                        background={"transparent"}
                        paddingX={10}
                        direction={"row"}
                        paddingBottom={30}
                        gap={10}
                        justify={"center"}
                    >
                        <Div gap={10} width={"44%"}>
                            <IconContainer>
                                <Icon name="arrow-right" type="feather" size={30} color={Colors.primary} />
                            </IconContainer>
                            <Text color={"#ff5757"}>Rahu Kaal</Text>
                        </Div>
                        <Div gap={10} width={"44%"}>
                            <IconContainer>
                                <Icon name="arrow-right" type="feather" size={30} color={Colors.primary} />
                            </IconContainer>
                            <Text color={"green"}>Shubh Muhurat</Text>
                        </Div>
                    </Div>
                </Days>
            </ScrollView>
        </Stack>
    );
};

const MantraContainer = styled(Div)`
    flex-direction: column;
    background-color: #fffada;
    justify-content: center;
    align-items: center;
    padding: 20px;
    border-radius: 16px;
    border: 1px solid #d4d4d4;
    margin-horizontal: 10px;
`;

const DecorationShabad = styled(Image).attrs({
    resizeMode: "cover",
})`
    width: 100%;
    height: 10px;
`;

const ShabadText = styled(Text)`
    padding-bottom: 12px;
`;

const Background = styled(Div)`
    width: 100%;
    padding: 0px;
    margin: 0px;
`;

const BackgroundImage = styled(Image).attrs({})`
    width: 70px;
    height: 70px;
    align-self: flex-end;
`;

const Days = styled(Div)`
    flex-direction: column;
    background-color: #fffada;
    margin-vertical: 20px;
    margin-horizontal: 10px;
    border-radius: 16px;
`;

const WhatsappIcon = styled(Image).attrs({
    resizeMode: "contain",
})`
    position: absolute;
    bottom: 10;
    right: 10;
    width: 35px;
    height: 35px;
`;

const IconContainer = styled(Div)`
    width: 100%;
    align-items: flex-start;
    padding-left: 4px;
    padding-vertical: 2px;
    border-radius: 8px;
    background-color: ${Colors.primary4};
`;
export default Darshan;

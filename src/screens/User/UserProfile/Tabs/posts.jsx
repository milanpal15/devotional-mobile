import React from "react";
import { Dimensions } from "react-native";

import { Div, Image, Stack, Text } from "@/customComponents";
import { Colors } from "@/utils";
const { height } = Dimensions.get("window");

const PostsTab = () => {
    return (
        <Stack wrapper height={height - 80}>
            <Div align={"center"} gap={16} paddingY={20}>
                <Image source={require("@/assets/images/empty.png")} width={260} height={260} />
                <Text color={Colors.muted}>No post yet!</Text>
            </Div>
        </Stack>
    );
};

export default PostsTab;

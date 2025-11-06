import React from "react";

import { Div, Text } from "@/customComponents";

const TextDivider = ({ text, divider }) => {
    return (
        <Div direction="row" justify="space-between" alignItems="center">
            {divider}
            <Text size={13}>{text}</Text>
            {divider}
        </Div>
    );
};

export default TextDivider;

import { TextInput as NativeInput } from "react-native";
import styled from "styled-components";

import Div from "./Div";
import Text from "./Text";

const CustomizedInput = styled(NativeInput).attrs((props) => ({
    textAlignVertical: props.multiline ? "top" : "center",
}))`
    padding: 8px 16px;
    font-size: 14px;
    color: black;
    height: ${({ height }) => height ?? "40px"};
    border: 1px solid rgba(86, 90, 90, 0.3);
    border-radius: ${({ radius }) => radius || "10px"};
    max-width: 100%;
    background-color: white;
    ${({ text }) => (text ? { textAlign: text } : {})}
`;

const Input = ({ label, labelColor, ...props }) => {
    return (
        <Div flex={1} style={{ position: "relative" }}>
            {label && <LabelText labelColor={labelColor}>{label}</LabelText>}
            <CustomizedInput {...props} />
        </Div>
    );
};

const LabelText = styled(Text).attrs({ size: 11.5 })`
    position: absolute;
    background-color: white;
    color: ${({ labelColor }) => labelColor || "#66666699"};
    border-radius: 5px;
    z-index: 100;
    padding: 0px 6px;
    letter-spacing: 0.4px;
    top: -9px;
    left: 10px;
`;

Input.Short = styled(CustomizedInput)`
    padding: 8px 12px;
    text-align: center;
    ${(props) => (props.width ? { width: props.width } : {})}
`;

export default Input;

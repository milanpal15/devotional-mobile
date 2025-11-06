import { Animated } from "react-native";
import styled from "styled-components";

import { Colors } from "@/utils/theme";

// font-family: ${({ fontFamily }) => fontFamily || "DMSansBold"};
const Text = styled(Animated.Text)`
    font-size: ${({ size }) => size || 14}px;
    font-weight: ${({ weight }) => weight || 400};
    ${({ background }) => (background ? { background } : {})};
    ${({ color }) => (color ? { color } : { color: Colors.black })};
    ${({ decoration }) => (decoration ? { textDecoration: decoration } : {})};
    ${({ height }) => (height ? { height } : {})};
    ${({ letterSpacing }) => (letterSpacing ? { letterSpacing } : {})};
    ${({ margin }) => (margin ? { margin } : {})};
    ${({ marginBottom }) => (marginBottom ? { marginBottom } : {})};
    ${({ marginTop }) => (marginTop ? { marginTop } : {})};
    ${({ marginY }) => (marginY ? { marginTop: marginY, marginBottom: marginY } : {})};
    ${({ padding }) => (padding ? { padding } : {})};
    ${({ paddingBottom }) => (paddingBottom ? { paddingBottom } : {})};
    ${({ paddingLeft }) => (paddingLeft ? { paddingLeft } : {})};
    ${({ paddingRight }) => (paddingRight ? { paddingRight } : {})};
    ${({ paddingTop }) => (paddingTop ? { paddingTop } : {})};
    ${({ paddingX }) => (paddingX ? { paddingLeft: paddingX, paddingRight: paddingX } : {})};
    ${({ paddingY }) => (paddingY ? { paddingTop: paddingY, paddingBottom: paddingY } : {})};
    ${({ text }) => (text ? { textAlign: text } : {})};
    ${({ width }) => (width ? { width } : {})};
    ${({ wordBreak }) => (wordBreak ? { wordBreak } : {})};
    ${({ wordSpacing }) => (wordSpacing ? { wordSpacing } : {})};
`;

export default Text;

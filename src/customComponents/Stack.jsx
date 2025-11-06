import { Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styled from "styled-components";

import { statusBarHeight } from "@/utils/constant";

const { width: windowWidth, height: windowHeight } = Dimensions.get("window");

const Stack = styled(SafeAreaView)`
    ${({ align }) => (align ? { alignItems: align } : {})}
    ${({ background }) => (background ? { background } : { background: "white" })};
    ${({ borderBottomWidth }) => (borderBottomWidth ? { borderBottomWidth } : {})};
    ${({ borderTopWidth }) => (borderTopWidth ? { borderTopWidth } : {})};
    ${({ borderColor }) => (borderColor ? { borderColor } : {})};
    ${({ direction }) => (direction ? { flexDirection: direction } : {})}
    ${({ flex }) => (flex ? { flex } : {})}
    ${({ gap }) => (gap ? { gap } : { gap: 4 })};
    ${({ height, wrapper }) => (height ? { height } : wrapper ? { height: windowHeight + statusBarHeight } : {})};
    ${({ justify }) => (justify ? { justifyContent: justify } : {})}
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
    ${({ position }) => (position ? { position } : { position: "relative" })};
    ${({ radius }) => (radius ? { borderRadius: radius } : {})};
    ${({ ratio }) => (ratio ? { aspectRatio: ratio } : {})};
    ${({ width, wrapper }) => (width ? { width } : wrapper ? { width: windowWidth } : {})};
    ${({ wrap }) => (wrap ? { flexWrap: wrap } : {})};
    ${({ zIndex }) => (zIndex ? { zIndex } : {})};
`;

export default Stack;

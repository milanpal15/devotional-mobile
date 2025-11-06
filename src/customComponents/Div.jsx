import { Animated } from "react-native";
import styled from "styled-components";

const Div = styled(Animated.View)`
    display: flex;
    ${({ align }) => (align ? { alignItems: align } : {})}
    ${({ background }) => (background ? { background } : { background: "white" })};
    ${({ borderBottomWidth }) => (borderBottomWidth ? { borderBottomWidth } : {})};
    ${({ borderTopWidth }) => (borderTopWidth ? { borderTopWidth } : {})};
    ${({ borderColor }) => (borderColor ? { borderColor } : {})};
    ${({ direction }) => (direction ? { flexDirection: direction } : {})}
    ${({ flex }) => (flex ? { flex } : {})}
    ${({ gap }) => (gap ? { gap } : { gap: 4 })};
    ${({ height }) => (height ? { height } : {})};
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
    ${({ width }) => (width ? { width } : {})};
    ${({ wrap }) => (wrap ? { flexWrap: wrap } : {})};
    ${({ zIndex }) => (zIndex ? { zIndex } : {})};
`;

export default Div;

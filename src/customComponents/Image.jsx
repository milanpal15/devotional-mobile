import { Animated } from "react-native";
import styled from "styled-components";

const Image = styled(Animated.Image).attrs(({ size }) => ({
    ...(size ? { size } : {}),
}))`
    ${({ width }) => (width ? { width } : {})}
    ${({ height }) => (height ? { height } : {})}
    ${({ objectFit }) => (objectFit ? { resizeMode: objectFit } : {})}
    ${({ overflow }) => (overflow ? { overflow } : {})}
    ${({ borderRadius }) => (borderRadius ? { borderRadius } : {})}
`;

export default Image;

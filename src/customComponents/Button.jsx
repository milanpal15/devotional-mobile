import React from "react";
import { ActivityIndicator, TouchableOpacity } from "react-native";
import { Defs, LinearGradient, Rect, Stop, Svg } from "react-native-svg";
import styled from "styled-components";

import { Colors } from "@/utils/theme";

import Text from "./Text";

const Button = ({
    buttonContainerStyle,
    onPress,
    loading = false,
    loaderSize = "small",
    loaderColor = "white",
    disabled = false,
    children,
}) => {
    return (
        <ButtonContainer disabled={disabled} style={buttonContainerStyle} onPress={onPress} activeOpacity={0.65}>
            <Gradient>
                {loading ? (
                    <ActivityIndicator size={loaderSize} color={loaderColor} />
                ) : (
                    <ButtonText>{children}</ButtonText>
                )}
            </Gradient>
        </ButtonContainer>
    );
};

const ButtonContainer = styled(TouchableOpacity).attrs({
    shadowOffset: { width: -2, height: 4 },
})`
    justify-content: center;
    border-radius: 30px;
    overflow: hidden;
    width: auto;
    height: auto;
    elevation: 2;
    shadow-opacity: 0.6;
`;

const Gradient = ({ children }) => {
    return (
        <Svg height="100%" width="100%">
            <Defs>
                <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                    <Stop offset="0" stopColor="#fc9a00" stopOpacity="1" />
                    <Stop offset="1" stopColor="#ff534e" stopOpacity="1" />
                </LinearGradient>
            </Defs>
            <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
            {children}
        </Svg>
    );
};

const ButtonText = styled(Text)`
    font-size: 14px;
    font-weight: 500;
    color: white;
    padding: 6px 0;
    text-align: center;
`;

Button.Large = ({
    buttonContainerStyle,
    onPress,
    loading = false,
    loaderSize = "small",
    loaderColor = "white",
    disabled = false,
    children,
}) => {
    return (
        <LargeButtonContainer disabled={disabled} style={buttonContainerStyle} onPress={onPress} activeOpacity={0.65}>
            <LargeButtonGradient>
                {loading ? (
                    <ActivityIndicator size={loaderSize} color={loaderColor} />
                ) : (
                    <LargeButtonText>{children}</LargeButtonText>
                )}
            </LargeButtonGradient>
        </LargeButtonContainer>
    );
};

const LargeButtonContainer = styled(TouchableOpacity).attrs({
    shadowOffset: { width: -2, height: 4 },
})`
    justify-content: center;
    border-radius: 30px;
    overflow: hidden;
    width: 100%;
    height: fit-content;
    elevation: 2;
    shadow-opacity: 0.6;
`;

const LargeButtonGradient = ({ children }) => (
    <Svg width={"100%"}>
        <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor="#fc9a00" stopOpacity="1" />
                <Stop offset="1" stopColor="#ff534e" stopOpacity="1" />
            </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
        {children}
    </Svg>
);

const LargeButtonText = styled(Text)`
    font-size: 18px;
    padding: 10px 0;
    font-weight: 600;
    color: white;
    text-align: center;
`;

Button.Secondary = ({
    buttonContainerStyle,
    onPress,
    loading = false,
    loaderSize = "small",
    loaderColor = "white",
    disabled = false,
    children,
    ...props
}) => {
    return (
        <SecondaryButtonContainer
            disabled={disabled}
            style={buttonContainerStyle}
            onPress={onPress}
            activeOpacity={0.65}
            {...props}
        >
            {loading ? (
                <ActivityIndicator size={loaderSize} color={loaderColor} />
            ) : (
                <SecondaryButtonText color={buttonContainerStyle.color || Colors.black}>{children}</SecondaryButtonText>
            )}
        </SecondaryButtonContainer>
    );
};

const SecondaryButtonContainer = styled(TouchableOpacity).attrs(({ shadowOffset }) => ({
    ...(shadowOffset ? { shadowOffset } : {}),
}))`
    justify-content: center;
    border-radius: 30px;
    overflow: hidden;
    align-items: center;
    width: fit-content;
    height: fit-content;
    padding: 6px 12px;
    ${({ style }) => (style ? { ...style } : {})};
`;

const SecondaryButtonText = styled(Text)`
    font-size: 14px;
    font-weight: 500;
    color: ${(props) => props.color};
`;

Button.Link = ({
    buttonContainerStyle,
    onPress,
    loading = false,
    loaderSize = "small",
    loaderColor = "white",
    disabled = false,
    children,
}) => {
    return (
        <LinkButtonContainer disabled={disabled} style={buttonContainerStyle} onPress={onPress} activeOpacity={0.65}>
            {loading ? (
                <ActivityIndicator size={loaderSize} color={loaderColor} />
            ) : (
                <LinkButtonText>{children}</LinkButtonText>
            )}
        </LinkButtonContainer>
    );
};

const LinkButtonContainer = styled(TouchableOpacity)`
    justify-content: center;
    border-radius: 16px;
    overflow: hidden;
    width: 100%;
    height: fit-content;
`;

const LinkButtonText = styled(Text)`
    font-size: 14px;
    font-weight: 500;
    color: ${Colors.primary};
`;

Button.Icon = ({ buttonContainerStyle, onPress, disabled = false, children }) => {
    return (
        <IconButtonContainer disabled={disabled} style={buttonContainerStyle} onPress={onPress} activeOpacity={0.4}>
            {children}
        </IconButtonContainer>
    );
};

const IconButtonContainer = styled(TouchableOpacity).attrs({
    shadowOffset: { width: -2, height: 4 },
})`
    justify-content: center;
    border-radius: 50px;
    overflow: hidden;
    background: white;
    align-items: center;
    display: flex;
    width: 26px;
    aspect-ratio: 1;
    shadow-opacity: 0.2;
`;

Button.Ghost = ({
    buttonContainerStyle,
    onPress,
    disabled = false,
    children,
    loading,
    loaderSize = "small",
    loaderColor = "white",
    ...props
}) => {
    return (
        <GhostButtonContainer
            style={buttonContainerStyle}
            disabled={disabled}
            onPress={onPress}
            activeOpacity={0.4}
            {...props}
        >
            {loading ? (
                <ActivityIndicator size={loaderSize} color={loaderColor} />
            ) : (
                <GhostButtonText>{children}</GhostButtonText>
            )}
        </GhostButtonContainer>
    );
};

const GhostButtonContainer = styled(TouchableOpacity)`
    justify-content: center;
    align-items: center;
    border-radius: 30px;
    overflow: hidden;
    ${(props) => (props.style ? { ...props.style } : {})};
`;

const GhostButtonText = styled(Text)`
    font-size: 14px;
    font-weight: 500;
    color: ${Colors.black};
`;

Button.Outlined = ({ buttonContainerStyle, children, ...props }) => {
    return (
        <OutlinedButtonContainer style={buttonContainerStyle} {...props}>
            {children}
        </OutlinedButtonContainer>
    );
};

const OutlinedButtonContainer = styled(TouchableOpacity)`
    justify-content: center;
    text-align: center;
    border-radius: 24px;
    border: 1px solid ${({ borderColor }) => borderColor || "gray"};
    ${({ style }) => (style ? { ...style } : {})};
`;

Button.TabButtonContainer = styled(TouchableOpacity)``;

Button.ButtonBase = styled(TouchableOpacity)``;

export default Button;

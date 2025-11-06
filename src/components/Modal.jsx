import React from "react";
import { Dimensions } from "react-native";
import styled from "styled-components";

import { Div } from "@/customComponents";
import { Colors } from "@/utils";

const { width: windowWidth, height: windowHeight } = Dimensions.get("window");

const Modal = ({ visible, onClose, children }) => {
    return visible ? (
        <ModalConatiner onPress={onClose}>
            <ModalContent>{children}</ModalContent>
        </ModalConatiner>
    ) : (
        <React.Fragment />
    );
};

export default Modal;

const ModalConatiner = styled(Div)`
    position: absolute;
    width: ${windowWidth}px;
    height: ${windowHeight}px;
    background: ${Colors.backdrop};
    align-items: center;
    justify-content: center;
    z-index: 100;
`;

const ModalContent = styled(Div)`
    width: 85%;
    min-height: 120px;
    border-radius: 16px;
    padding: 16px;
    background: ${Colors.white};
    position: relative;
`;

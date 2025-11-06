import { useNavigation } from "@react-navigation/native";
import { useEffect } from "react";
import { BackHandler } from "react-native";

const useHandleNavigation = (goBackFunction, goBack, fallbackScreen) => {
    const navigation = useNavigation();

    useEffect(() => {
        const backHandler = BackHandler.addEventListener("hardwareBackPress", handleBackPress);
        return () => backHandler.remove();
    }, [goBackFunction, goBack, fallbackScreen, navigation]);

    const handleBackPress = () => {
        if (!(goBackFunction && goBackFunction())) {
            if (goBack) navigation.goBack();
            else if (fallbackScreen) navigation.navigate(fallbackScreen);
        }
        return true;
    };

    const navigate = (screen) => navigation.navigate(screen || fallbackScreen);

    return { navigate };
};

export default useHandleNavigation;

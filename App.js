import { NavigationContainer } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import Toast from "react-native-toast-notifications";
import { Provider } from "react-redux";

import { createReduxStore } from "@/reduxStore";

import Screens from "./src/screens";

export default function App() {
    const [store, setStore] = useState(null);

    useEffect(() => {
        const asyncCreateStore = async () => {
            const store = await createReduxStore();
            setStore(store);
        };
        asyncCreateStore();
    }, []);

    return (
        <React.Fragment>
            {store ? (
                <Provider store={store}>
                    <NavigationContainer>
                        <Screens />
                    </NavigationContainer>
                    <Toast
                        offset={50}
                        animationType={"zoom-in"}
                        animationDuration={0}
                        ref={(ref) => (global["toast"] = ref)}
                    />
                </Provider>
            ) : (
                <React.Fragment />
            )}
        </React.Fragment>
    );
}

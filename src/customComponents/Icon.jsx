import React from "react";
import AntDesign from "react-native-vector-icons/AntDesign";
import Entypo from "react-native-vector-icons/Entypo";
import EvilIcons from "react-native-vector-icons/EvilIcons";
import Feather from "react-native-vector-icons/Feather";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import FontAwesome5 from "react-native-vector-icons/FontAwesome5";
import FontAwesome5Brands from "react-native-vector-icons/FontAwesome5Pro";
import Fontisto from "react-native-vector-icons/Fontisto";
import Foundation from "react-native-vector-icons/Foundation";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Octicons from "react-native-vector-icons/Octicons";
import SimpleLineIcons from "react-native-vector-icons/SimpleLineIcons";
import Zocial from "react-native-vector-icons/Zocial";

const Icon = ({ name, ...props }) => {
    const splittedName = name.split(" ");
    const libraryCode = splittedName[0];

    if (libraryCode == "antdesign") return <AntDesign {...props} name={splittedName[1]} />;
    if (libraryCode == "entypo") return <Entypo {...props} name={splittedName[1]} />;
    if (libraryCode == "evilicons") return <EvilIcons {...props} name={splittedName[1]} />;
    if (libraryCode == "feather") return <Feather {...props} name={splittedName[1]} />;
    if (libraryCode == "fontawesome") return <FontAwesome {...props} name={splittedName[1]} />;
    if (libraryCode == "fontawesome5") return <FontAwesome5 {...props} name={splittedName[1]} />;
    if (libraryCode == "fontawesome5brands") return <FontAwesome5Brands {...props} name={splittedName[1]} />;
    if (libraryCode == "fontisto") return <Fontisto {...props} name={splittedName[1]} />;
    if (libraryCode == "foundation") return <Foundation {...props} name={splittedName[1]} />;
    if (libraryCode == "ionicons") return <Ionicons {...props} name={splittedName[1]} />;
    if (libraryCode == "materialcommunityicons") return <MaterialCommunityIcons {...props} name={splittedName[1]} />;
    if (libraryCode == "materialicons") return <MaterialIcons {...props} name={splittedName[1]} />;
    if (libraryCode == "octicons") return <Octicons {...props} name={splittedName[1]} />;
    if (libraryCode == "simplelineicons") return <SimpleLineIcons {...props} name={splittedName[1]} />;
    if (libraryCode == "zocial") return <Zocial {...props} name={splittedName[1]} />;
    return <React.Fragment />;
};

export default Icon;

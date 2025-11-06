import { Platform } from "react-native";
import { NativeModules } from "react-native";

const { StatusBarManager } = NativeModules;
export const statusBarHeight = Platform.OS === "ios" ? StatusBarManager.getHeight() : StatusBarManager.HEIGHT;

export const numberRegex = /^\d+$/;

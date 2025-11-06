import AsyncStorage from "@react-native-async-storage/async-storage";

import { ObjectId } from "@/utils/helper";

class userService {
    getAccessToken = () => AsyncStorage.getItem("accessToken");
    getRefreshToken = () => AsyncStorage.getItem("refreshToken");

    setAccessToken = (token) => AsyncStorage.setItem("accessToken", token);
    setRefreshToken = (token) => AsyncStorage.setItem("refreshToken", token);

    async login(data) {
        return {
            data: {
                ...data,
                _id: ObjectId(),
                access_token: ObjectId(),
                refresh_token: ObjectId(),
            },
        };
    }

    async getUserData() {
        const userData = await AsyncStorage.getItem("userData");
        return { data: userData };
    }

    // async checkUsername(username) {
    //     return await http.get(`/api/user/check_username?username=${username}`);
    // }

    async logout() {
        await AsyncStorage.clear();
    }
}

export default new userService();

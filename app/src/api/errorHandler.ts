import { ToastAndroid } from "react-native";

const errorHandler = (error: any) => {
    if (error.response) {
        const status = error.response.status;
        const statusText = error.response.statusText;
        ToastAndroid.show(`${statusText}`, ToastAndroid.LONG);
    }
    else {
        ToastAndroid.show('Network/Client error!', ToastAndroid.LONG);
    }
};

export default errorHandler;
import Toast from "react-native-simple-toast";

const errorHandler = (error: any) => {
    if (error.response) {
        const statusText = error.response.statusText;
        Toast.show(`${statusText}`, Toast.LONG);
    }
    else {
        Toast.show('Network/Client error!', Toast.LONG);
    }
};

export default errorHandler;
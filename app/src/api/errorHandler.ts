const errorHandler = (error: any) => {
    if (error.response) {
        const status = error.response.status;
        const statusText = error.response.statusText;
        console.warn(`${status}: ${statusText}`);
    }
    else {
        console.warn('Network/Client error!  ' + error);
    }
};

export default errorHandler;
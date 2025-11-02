import { Theme } from "@/src/providers/ThemeProvider";

const indoorMapStyle = (theme: Theme): any => {
    return {
        loadingView: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: theme.primary.val
        },
        loadingActivityIndicator: {
            color: theme.text.val
        },
        noMuseum: {
            flex: 1,
            backgroundColor: theme.primary.val
        },
        noFloorPlan: {
            flex: 1,
            backgroundColor: theme.primary.val,
            justifyContent: 'center',
            alignItems: 'center'
        },
        map: {
            flex: 1,
            width: '100%',
            height: '100%'
        }
    };
};

export default indoorMapStyle;
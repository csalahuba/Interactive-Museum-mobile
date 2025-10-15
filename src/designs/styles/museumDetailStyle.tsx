import { Theme } from '@/src/providers/ThemeProvider';

const museumDetailStyle = (theme: Theme): any => {
    return {
        Image: {
            width: 200,
            height: 200,
            borderWidth: 0.8,
            borderColor: theme.border.val,
            borderRadius: 12,
            margin: 10,
            marginRight: 0
        },
        ImageScroll: {
            backgroundColor: theme.secondary.val,
            margin: 5,
            borderRadius: 8
        },
        descriptionContainer: {
            margin: 15,
            alignItems: 'center'
        },
        button: {
            width: 100,
            borderColor: theme.border.val,
            borderWidth: 0.8
        },
        startJourneyButton: {
            width: 200,
            borderColor: theme.border.val,
            borderWidth: 0.8,
            borderRadius: 0.1,
            paddingVertical: 15,
            paddingHorizontal: 20,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 10,
            minHeight: 50
        }
    };
};

export default museumDetailStyle;
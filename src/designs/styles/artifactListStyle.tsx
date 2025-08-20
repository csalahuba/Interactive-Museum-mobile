import { Theme } from '@/src/providers/ThemeProvider';

const artifactListStyle = (theme: Theme): any => {
    return {
        container: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-around',
            gap: 10,
            marginTop: 20
        },
        pickerContainerBig: {
            margin: 25,
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center'
        },
        pickerContainerSmall: {
            backgroundColor: theme.secondary.val,
            borderRadius: 12,
            borderColor: theme.border.val,
            borderWidth: .8
        },
        picker: {
            height: 50,
            width: 140,
            opacity: 1,
            color: theme.text.val
        },
        header: {
            marginRight: 20
        },
        cardBack: {
            backgroundColor: theme.secondary.val,
            padding: 10,
            borderRadius: 12,
            alignItems: 'center',
            width: 160,
        },
        cardImage: {
            width: 140,
            height: 140,
            borderWidth: 0.8,
            borderColor: theme.border.val,
            borderRadius: 12,
            marginBottom: 8
        },
        cardText: {
            fontSize: 14,
            color: theme.text.val,
            textAlign: 'center',
            width: 140
        }
    };
};

export default artifactListStyle;
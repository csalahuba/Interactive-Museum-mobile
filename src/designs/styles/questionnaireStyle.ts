import { Theme } from '@/src/providers/ThemeProvider';

const questionnaireStyle = (theme: Theme): any => {
    return {
        container: {
            flex: 1,
            padding: 16,
        },
        questionCard: {
            backgroundColor: theme.secondary.val,
            borderRadius: 12,
            padding: 16,
            marginVertical: 10,
            borderWidth: 1,
            borderColor: theme.border.val,
        },
        questionText: {
            fontSize: 18,
            color: theme.text.val,
            marginBottom: 20,
            textAlign: 'center',
        },
        answerContainer: {
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginBottom: 20,
        },
        answerButton: {
            width: 50,
            height: 50,
            borderRadius: 25,
            justifyContent: 'center',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: theme.border.val,
        },
        answerText: {
            fontSize: 18,
            color: theme.text.val,
            textAlign: 'center',
        },
        buttonContainer: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        button: {
            width: 100,
            borderColor: theme.border.val,
            borderWidth: 0.8
        },
    };
};

export default questionnaireStyle;
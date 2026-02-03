import { StyleSheet } from "react-native-unistyles";

const lightTheme = {
    colors: {
        primary: '#b6c649'
    }
}

const darkTheme = {
    colors: {
        primary: '#2c4251'
    }
}

const appThemes = {
    light: lightTheme,
    dark: darkTheme
}

type AppThemes = {
    light: typeof lightTheme
    dark: typeof darkTheme
}

declare module 'react-native-unistyles' {
    export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
    settings: {
        adaptiveThemes: true
    },
    themes: appThemes
})
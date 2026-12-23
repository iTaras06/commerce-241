export default interface IColorScheme {
    primary: string,
    onPrimary: string,
    primaryContainer: string;
    onPrimaryContainer: string;
    primaryFixed: string;
    primaryFixedDim: string;

    secondary: string,
    onSecondary: string,
    secondaryContainer: string;
    secondaryFixed: string;
    secondaryFixedDim: string;

    tertiary: string,
    onTertiary: string,
    tertiaryContainer: string;
    tertiaryFixed: string;
    tertiaryFixedDim: string;

    error: string;
    onError: string;
    errorContainer: string;
    onErrorContainer: string;

    surface: string;
    surfaceDim: string;
    surfaceContainerHigh: string;
    onSurface: string;
    outline: string;
}
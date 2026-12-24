import type ITheme from "../../features/theme/model/ITheme";
import typographyNunito from "./TypographyNunito";

const themeLight:ITheme = {
    colorScheme: {

        primary:              "#ff8d4b",
        onPrimary:            "#290e00",
        primaryContainer:     "#ffdbcc",
        onPrimaryContainer:   "#381200",
        primaryFixed:         "#f8c298",
        primaryFixedDim:      "#d95204",

        secondary:            "#b99c88",
        onSecondary:          "#1f0f01",
        secondaryContainer:   "#ffdbc7",
        secondaryFixed:       "#f8d0b3", // hover
        secondaryFixedDim:    "#6f513e", // active

        tertiary:             "#192a44",
        onTertiary:           "#0c1e38",
        tertiaryContainer:    "#d6e3ff",
        tertiaryFixed:        "#284166",
        tertiaryFixedDim:     "#101c2e",

        error:                "#bc6762",
        onError:              "#1c0301",
        errorContainer:       "#feaca5",
        onErrorContainer:     "#990c04",

        surface:              "#FEFEFE",
        surfaceDim:           "#00000055",
        surfaceContainerHigh: "#e0e0e0",
        onSurface:            "#1f1f1f",
        outline:              "#8a8a8a",
    },
    typography: typographyNunito,
}

export default themeLight;

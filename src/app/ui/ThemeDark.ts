import type ITheme from "../../features/theme/model/ITheme";
import typographyNunito from "./TypographyNunito";


const themeDark:ITheme = {
    colorScheme: {
        primary:              "#a13b00",
        onPrimary:            "#FFFFFF",

        primaryContainer:     "#7c2e00",
        onPrimaryContainer:   "#ffdbcc",
        primaryFixed:         "#f4894c", // hover
        primaryFixedDim:      "#421a03", // active

        secondary:            "#8f6d54",
        onSecondary:          "#FFFFFF",
        secondaryContainer:   "#5c3010",
        secondaryFixed:       "#dda57d", // hover
        secondaryFixedDim:    "#644834", // active

        tertiary:             "#a4c0f0",
        onTertiary:           "#FFFFFF",
        tertiaryContainer:    "#223859",
        tertiaryFixed:        "#c0d5f8",
        tertiaryFixedDim:     "#7f9fd4",

        error:                "#8c1d18",
        onError:              "#FFFFFF",
        errorContainer:       "#f2665e",
        onErrorContainer:     "#590600",

        surface:              "#202020",
        surfaceDim:           "#00000088",
        surfaceContainerHigh: "#3d3d3d",
        onSurface:            "#F0F0F0",
        outline:              "#6e6e6e",
    },
    typography: typographyNunito,
}

export default themeDark;

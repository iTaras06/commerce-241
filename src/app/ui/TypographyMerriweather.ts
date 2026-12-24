import type ITypography from "../../features/theme/model/ITypography";

const normal: React.CSSProperties = {
    fontFamily: '"Merriweather", serif',
    fontWeight: 400,
    fontStyle: 'normal',
};

const emphasized: React.CSSProperties = {
    fontFamily: '"Merriweather", serif',
    fontWeight: 700,
    fontStyle: 'normal',
};

const headlineMediumSize: React.CSSProperties = {
    fontSize: '26pt',
    letterSpacing: '0pt',
    lineHeight: '34pt',
};

const typographyMerriweather: ITypography = {
    bodySmall: {
        ...normal,
        fontSize: '11pt',
        letterSpacing: '0.2pt',
        lineHeight: '16pt',
    },
    bodyMedium: {
        ...normal,
        fontSize: '13pt',
        letterSpacing: '0.15pt',
        lineHeight: '20pt',
    },
    headlineMedium: { ...normal, ...headlineMediumSize },
    headlineMediumEmphasized: { ...emphasized, ...headlineMediumSize },
};

export default typographyMerriweather;
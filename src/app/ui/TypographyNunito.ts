import type ITypography from "../../features/theme/model/ITypography";

const normal:React.CSSProperties = {
    fontFamily: '"Nunito Sans", sans-serif',
    fontOpticalSizing: 'auto',
    fontWeight: 400,
    fontStyle: 'normal',
    fontVariationSettings: "'wdth' 100, 'wght' 400",
}
const emphasized:React.CSSProperties = {
    fontFamily: '"Nunito Sans", sans-serif',
    fontOpticalSizing: 'auto',
    fontWeight: 500,
    fontStyle: 'normal',
    fontVariationSettings: "'wdth' 100, 'wght' 500",
}

const headlineMediumSize:React.CSSProperties = {
    fontSize: '28pt',
    letterSpacing: '0pt',
    lineHeight: '36pt',

}

const typographyNunito:ITypography = {
    bodySmall: { ...normal,
        fontSize: '12pt',
        letterSpacing: '0.4pt',
        lineHeight: '16pt',
    }, 
    bodyMedium: { ...normal,
        fontSize: '14pt',
        letterSpacing: '0.25pt',
        lineHeight: '20pt',
    },
    headlineMedium: { ...normal, ...headlineMediumSize },
    headlineMediumEmphasized: { ...emphasized, ...headlineMediumSize},


};

export default typographyNunito;
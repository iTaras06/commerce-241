export default interface ITypography {
    bodySmall: React.CSSProperties,
    bodyMedium: React.CSSProperties,
    // bodyLarge: React.CSSProperties,
    // headlineSmall: React.CSSProperties,
    headlineMedium: React.CSSProperties,
    // headlineLarge: React.CSSProperties,
    headlineMediumEmphasized: React.CSSProperties,

}

/*
    Типографіка проєкту (не плутати з типографією) - 
    набір правил, підходів, зразків з оформлення текстової компоненти:
    - вибір шрифтів
    - розмірів
    - кольорів
    - акцентів
    ...
    Material 3 has one type scale containing two sets of type styles: 15 baseline and 15 emphasized. Both of these style sets follow the same scale from Display Large to Label Small.

    групи шріфтів за розмірами:
    Display - Headline - Title - Body - Label

    підгрупи (кожної групи)
    Large - Medium - Small
    
    акцент (Emphasized)
    regular - emphasized

    
.nunito-sans-<uniquifier> {
  font-family: "Nunito Sans", sans-serif;
  font-optical-sizing: auto;
  font-weight: <weight>;
  font-style: normal;
  font-variation-settings:
    "wdth" 100,
    "YTLC" 500;
}

*/ 
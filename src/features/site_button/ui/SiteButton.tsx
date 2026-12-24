import { useContext } from 'react';
import './SiteButton.css';
import AppContext from '../../context/lib/AppContext';

const ButtonTypes = {
    primary: "primary",
    secondary: "secondary",
    danger: "danger",
    disabled: "disabled",
} as const;

type ButtonTypes = typeof ButtonTypes[keyof typeof ButtonTypes];

function SiteButton(
    {buttonType, title, action, className,}:
    {
        buttonType?: ButtonTypes, 
        title: string,
        action?: ()=>void,
        className?: string,
    }
) {
    const {theme} = useContext(AppContext);
    
    buttonType ??= ButtonTypes.primary;

    return <button 
                style={{
                    '--btn-bg':
                      buttonType == ButtonTypes.danger    ? theme?.colorScheme.error 
                    : buttonType == ButtonTypes.secondary ? theme?.colorScheme.secondary
                    : buttonType == ButtonTypes.disabled  ? theme?.colorScheme.surfaceContainerHigh
                    : theme?.colorScheme.primary,
                    '--btn-color':
                      buttonType == ButtonTypes.danger    ? theme?.colorScheme.onError 
                    : buttonType == ButtonTypes.secondary ? theme?.colorScheme.onSecondary
                    : buttonType == ButtonTypes.disabled  ? theme?.colorScheme.onSurface
                    : theme?.colorScheme.onPrimary,
                    '--btn-border':
                      buttonType == ButtonTypes.danger    ? theme?.colorScheme.onErrorContainer 
                    : buttonType == ButtonTypes.secondary ? theme?.colorScheme.secondaryFixedDim
                    : buttonType == ButtonTypes.disabled  ? theme?.colorScheme.outline
                    : theme?.colorScheme.primaryFixedDim,
                    '--btn-hover':
                      buttonType == ButtonTypes.danger    ? theme?.colorScheme.errorContainer 
                    : buttonType == ButtonTypes.secondary ? theme?.colorScheme.secondaryFixed
                    : buttonType == ButtonTypes.disabled  ? theme?.colorScheme.surfaceContainerHigh
                    : theme?.colorScheme.primaryFixed,
                    '--btn-active':
                      buttonType == ButtonTypes.danger    ? theme?.colorScheme.onErrorContainer 
                    : buttonType == ButtonTypes.secondary ? theme?.colorScheme.secondaryFixedDim
                    : buttonType == ButtonTypes.disabled  ? theme?.colorScheme.surfaceContainerHigh
                    : theme?.colorScheme.primaryFixedDim,
                } as React.CSSProperties}
                className={`site-button site-button-${buttonType} ${className ?? ''}` }
                onClick={() => {if(action)action();}}>
        {title}
    </button>;
}

export {ButtonTypes, SiteButton}
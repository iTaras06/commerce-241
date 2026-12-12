export const ToastType = {
    info: "info",
    warning: "warning",
    error: "error",
} as const;

export type ToastType = typeof ToastType[keyof typeof ToastType];

export default interface IToast {
    id?: number,
    title?: string,
    message: string,
    type?: ToastType,
    interval?: number,
    isUrgent?: boolean,
    action?: () => void,
}
import type { ButtonTypes } from "../../site_button/ui/SiteButton";

export default interface IModalButton {
    title: string,
    type: ButtonTypes,
    action?: ()=>void,
}
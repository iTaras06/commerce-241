import type IUser from "../../../entities/user/model/IUser";

export default interface IAppContext {
    user?: IUser,
    setUser(_:IUser | undefined):void,
    isBusy: boolean,
    setBusy(_:boolean):void,
}
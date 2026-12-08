import Base64 from "../../../shared/base64/Base64";
import type IUser from "../model/IUser";

export default class UserService {
    static #userKey:string = "user-241";

    static saveLocal(user:IUser):void {
        window.localStorage.setItem(
            UserService.#userKey,
            Base64.encode(JSON.stringify(user))
        );
    }

    static loadLocal():IUser | undefined {
        const userData = window.localStorage.getItem(
            UserService.#userKey
        );
        if(userData == null) return undefined;


        try {
            const user: IUser = JSON.parse(Base64.decode(userData));
            const expTime = Number(user?.token?.exp);
            const now = Date.now();

            const bufferMs = 10 * 1000;

            if (!expTime || Number.isNaN(expTime) || expTime - bufferMs <= now) {
                console.warn("UserService: токен недійсний або термін його дії добігає кінця. Збережені дані видалено.", {
                    exp: expTime,
                    now,
                    remainingSec: Math.round((expTime - now) / 1000)
                });
                UserService.deleteLocal();
                return undefined;
            }

            console.log(`UserService: токен дійсний (залишилось ~${Math.round((expTime - now) / 1000)} сек.)`);
            return user;
        }
        catch (err) {
            console.error("UserService: помилка читання збережених даних", err);
            UserService.deleteLocal();
            return undefined;
        }
    }

    static deleteLocal():void {
        window.localStorage.removeItem(
            UserService.#userKey
        );
    }
}
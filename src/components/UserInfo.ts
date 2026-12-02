import type { UserData, UserFormData, UserSelector } from "../types/types.js";

export class UserInfo {
    private nameElement: HTMLElement;
    private descriptionElement: HTMLElement;
    private avatarElement: HTMLImageElement;

    constructor(
        { nameSelector, descriptionSelector, avatarSelector, }: UserSelector,
    ) {
        const name = document.querySelector<HTMLElement>(nameSelector);
        const description = document.querySelector<HTMLElement>(descriptionSelector);
        const avatar = document.querySelector<HTMLImageElement>(avatarSelector);

        if (!name || !description || !avatar) {
            throw new Error("No se encontro la informacion del usuario");
        }

        this.nameElement = name;
        this.descriptionElement = description;
        this.avatarElement = avatar;
    }

    public getUserInfo(): UserFormData {
        return {
            name: this.nameElement.textContent ?? "",
            about: this.descriptionElement.textContent ?? "",
        };
    }

    public setUserInfo(data: UserData): void {
        this.nameElement.textContent = data.name;
        this.descriptionElement.textContent = data.about;
        if (data.avatar) {
            this.avatarElement.src = data.avatar;
        }
    }
}
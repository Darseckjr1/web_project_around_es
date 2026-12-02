export class UserInfo {
    nameElement;
    descriptionElement;
    avatarElement;
    constructor({ nameSelector, descriptionSelector, avatarSelector, }) {
        const name = document.querySelector(nameSelector);
        const description = document.querySelector(descriptionSelector);
        const avatar = document.querySelector(avatarSelector);
        if (!name || !description || !avatar) {
            throw new Error("No se encontro la informacion del usuario");
        }
        this.nameElement = name;
        this.descriptionElement = description;
        this.avatarElement = avatar;
    }
    getUserInfo() {
        return {
            name: this.nameElement.textContent ?? "",
            about: this.descriptionElement.textContent ?? "",
        };
    }
    setUserInfo(data) {
        this.nameElement.textContent = data.name;
        this.descriptionElement.textContent = data.about;
        if (data.avatar) {
            this.avatarElement.src = data.avatar;
        }
    }
}

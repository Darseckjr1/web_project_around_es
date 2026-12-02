import { Popup } from "./Popup.js";
export class PopupWithConfirmation extends Popup {
    confirmCallback;
    constructor(popupSelector, confirmCallback) {
        super(popupSelector);
        this.confirmCallback = confirmCallback;
    }
    setEventListeners() {
        super.setEventListeners();
        const button = this.popupElement.querySelector(".popup__button");
        button?.addEventListener("click", async () => {
            try {
                await this.confirmCallback();
                this.close();
            }
            catch (err) {
                console.error(err);
            }
        });
    }
}

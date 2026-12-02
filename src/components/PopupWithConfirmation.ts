import { Popup } from "./Popup.js";

type ConfirmCallback = () => Promise<void>;

export class PopupWithConfirmation extends Popup {
  private confirmCallback: ConfirmCallback;

  constructor(popupSelector: string, confirmCallback: ConfirmCallback) {
    super(popupSelector);
    this.confirmCallback = confirmCallback;
  }

  public setEventListeners(): void {
    super.setEventListeners();
    const button = this.popupElement.querySelector<HTMLButtonElement>(".popup__button");
    button?.addEventListener("click", async () => {
        try {
            await this.confirmCallback();
            this.close();
        } catch (err) {
            console.error(err);
        }
    });
  }
}
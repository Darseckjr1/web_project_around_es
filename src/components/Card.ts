import type { CardData } from "../types/types";

export class Card {
    private data: CardData;
    private templateSelector: string;
    private handleCardClick: (data: CardData) => void;
    private element: HTMLLIElement;
    private handleDeleteClick: (data: CardData, element: HTMLLIElement) => void;
    private currentUserId: string;
    private handleLikeClick: (data: CardData) => Promise<CardData>;

    constructor(
        data: CardData,
        templateSelector: string,
        currentUserId: string,
        handleCardClick: (data: CardData) => void,
        handleDeleteClick: (data: CardData, element: HTMLLIElement) => void,
        handleLikeClick: (data: CardData) => Promise<CardData>,
    ) {
        this.data = data;
        this.templateSelector = templateSelector;
        this.currentUserId = currentUserId;
        this.handleCardClick = handleCardClick;
        this.handleDeleteClick = handleDeleteClick;
        this.handleLikeClick = handleLikeClick;

        const cardTemplate = document.querySelector<HTMLTemplateElement>(this.templateSelector);

        if (!cardTemplate) {
            throw new Error("No se encontró la plantilla");
        }

        const cardElement = cardTemplate.content.querySelector<HTMLLIElement>(".card");

        if (!cardElement) {
            throw new Error("No se encontró la tarjeta en la plantilla");
        }

        this.element = cardElement.cloneNode(true) as HTMLLIElement;
        this.setCardContent();
        this.setEventListeners();
    }

    private setEventListeners(): void {
        const cardImage = this.element.querySelector<HTMLImageElement>(".card__image");
        const cardLikeButton = this.element.querySelector<HTMLButtonElement>(".card__like-button");
        const cardDeleteButton = this.element.querySelector<HTMLButtonElement>(".card__delete-button");

        if (cardImage && cardLikeButton && cardDeleteButton) {
            cardImage.addEventListener("click", () => {
                this.handleCardClick(this.data);
            });

            cardLikeButton.classList.toggle(
                "card__like-button_is-active",
                this.data.isLiked,
            );

            cardLikeButton.addEventListener("click", async () => {
                try {
                    const updatedCard = await this.handleLikeClick(this.data);
                    this.data = updatedCard;
                    cardLikeButton.classList.toggle("card__like-button_is-active", this.data.isLiked);
                } catch (error) {
                    console.error(error);
                }
            });

            if (this.data.owner === this.currentUserId) {
                cardDeleteButton.addEventListener("click", () => {
                    this.handleDeleteClick(this.data, this.element);
                });
            } else {
                cardDeleteButton.remove();
            }
            
        }
    }

    private setCardContent(): void {
        const cardTitle = this.element.querySelector<HTMLElement>(".card__title");
        const cardLink = this.element.querySelector<HTMLImageElement>(".card__image");

        if (cardTitle && cardLink) {
            cardTitle.textContent = this.data.name;
            cardLink.src = this.data.link;
            cardLink.alt = this.data.name;
        }
    }

    public getElement(): HTMLElement {
        return this.element;
    }
}

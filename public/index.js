import { FormValidator } from "./components/FormValidator.js";
import { defaultFormConfig } from "./utils/constants.js";
import { Card } from "./components/Card.js";
import { Section } from "./components/Section.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { PopupWithConfirmation } from "./components/PopupWithConfirmation.js";
import { UserInfo } from "./components/UserInfo.js";
import { token } from "./utils/token.js";
import { Api } from "./components/Api.js";
let profileForm = null;
let cardForm = null;
let section = null;
let currentUserId = "";
const pendingDelete = {
    card: null,
    element: null,
};
const api = new Api({
    baseUrl: "https://around-api.es.tripleten-services.com/v1",
    headers: {
        authorization: token,
        "Content-Type": "application/json",
    }
});
const popupWithConfirmation = new PopupWithConfirmation("#confirmation-popup", async () => {
    const card = pendingDelete.card;
    const element = pendingDelete.element;
    if (!card || !element)
        return;
    await api.deleteCard(card._id);
    element.remove();
});
popupWithConfirmation.setEventListeners();
function handleDeleteClick(data, element) {
    pendingDelete.card = data;
    pendingDelete.element = element;
    popupWithConfirmation.open();
}
/* Profile section */
const editProfileButton = document.querySelector(".profile__edit-button");
const nameInput = document.querySelector(".popup__input_type_name");
const descriptionInput = document.querySelector(".popup__input_type_description");
const profileModalForm = document.querySelector("#edit-profile-form");
const userInfo = new UserInfo({
    nameSelector: ".profile__title",
    descriptionSelector: ".profile__description",
    avatarSelector: ".profile__image",
});
let avatarForm = null;
const avatarEditButton = document.querySelector(".profile__image-edit-button");
const avatarModalForm = document.querySelector("#avatar-form");
if (avatarModalForm) {
    avatarForm = new FormValidator(defaultFormConfig, avatarModalForm);
    avatarForm.enableValidation();
}
if (profileModalForm) {
    profileForm = new FormValidator(defaultFormConfig, profileModalForm);
    profileForm.enableValidation();
}
async function initializeApp() {
    try {
        const [userData, initialCards] = await Promise.all([
            api.getUserInfo(),
            api.getInitialCards(),
        ]);
        userInfo.setUserInfo(userData);
        currentUserId = userData._id;
        section = new Section({
            items: initialCards,
            renderer: (item) => {
                const card = new Card(item, "#card__template", currentUserId, handleCardClick, handleDeleteClick, handleLikeClick);
                section?.addItem(card.getElement());
            },
        }, ".cards__list");
        section?.renderItems();
    }
    catch (err) {
        console.error("Fallo al cargar los datos iniciales:", err);
    }
}
function fillProfileForm() {
    const userData = userInfo.getUserInfo();
    if (nameInput && descriptionInput) {
        nameInput.value = userData.name;
        descriptionInput.value = userData.about;
    }
}
function handleOpenEditModal() {
    fillProfileForm();
    profileForm?.resetValidation();
    popupWithProfileForm.open();
}
async function handleAvatarFormSubmit(data) {
    if (avatarModalForm?.checkValidity()) {
        const avatarUpdate = await api.updateAvatar(data.avatar);
        userInfo.setUserInfo(avatarUpdate);
    }
}
async function handleProfileFormSubmit(values) {
    if (profileModalForm?.checkValidity() === true) {
        const userData = {
            name: values.name,
            about: values.description,
        };
        const profileEdit = await api.updateUserInfo(userData);
        userInfo.setUserInfo(profileEdit);
    }
}
const popupWithAvatarForm = new PopupWithForm("#avatar-popup", handleAvatarFormSubmit);
popupWithAvatarForm.setEventListeners();
avatarEditButton?.addEventListener("click", () => {
    avatarModalForm?.reset();
    avatarForm?.resetValidation();
    popupWithAvatarForm.open();
});
const popupWithProfileForm = new PopupWithForm("#edit-popup", handleProfileFormSubmit);
popupWithProfileForm.setEventListeners();
editProfileButton?.addEventListener("click", function () {
    handleOpenEditModal();
});
/* Cards section */
const popupWithProfileImage = new PopupWithImage("#image-popup");
popupWithProfileImage.setEventListeners();
function handleCardClick(data) {
    popupWithProfileImage.open(data);
}
function handleLikeClick(data) {
    return api.changeLikeStatus(data._id, data.isLiked);
}
/* Add Card Form */
const cardModalForm = document.querySelector("#new-card-form");
const cardOpenButtonForm = document.querySelector(".profile__add-button");
if (cardModalForm) {
    cardForm = new FormValidator(defaultFormConfig, cardModalForm);
    cardForm.enableValidation();
}
async function handleCardFormSubmit(values) {
    if (cardModalForm?.checkValidity() !== true) {
        return;
    }
    const newCardData = {
        name: values["place-name"],
        link: values.link,
    };
    const sendCardAwait = await api.addCard(newCardData);
    const newCard = new Card(sendCardAwait, "#card__template", currentUserId, handleCardClick, handleDeleteClick, handleLikeClick);
    section?.addItem(newCard.getElement());
}
const popupWithCardForm = new PopupWithForm("#new-card-popup", handleCardFormSubmit);
popupWithCardForm.setEventListeners();
cardOpenButtonForm?.addEventListener("click", function () {
    cardModalForm?.reset();
    cardForm?.resetValidation();
    popupWithCardForm.open();
});
initializeApp();

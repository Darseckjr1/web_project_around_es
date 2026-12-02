export interface FormConfig {
    inputs: string,
    submitButton: string,
    inactiveButtonClass: string,
    inputErrorClass: string,
    inputErrorTextClass: string
}

export interface CardData {
    _id: string;
    name: string;
    link: string;
    owner: string;
    createdAt: string;
    isLiked: boolean;
  }

export interface CardFormData {
       name: string;
       link: string;
     }

export interface UserData {
    name: string;
    about: string;
    avatar: string;
    _id: string;
}

export interface UserFormData {
    name: string;
    about: string;
}

export interface UserSelector {
    nameSelector: string;
    descriptionSelector: string;
    avatarSelector: string;
}
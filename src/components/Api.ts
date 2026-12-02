import type { CardData, CardFormData, UserData, UserFormData } from "../types/types.js";

type ApiOptions = {
    baseUrl: string;
    headers: Record<string, string>;
};

export class Api {
    private _baseUrl: string;
    private _headers: Record<string, string>;
    
    
    constructor(options: ApiOptions) {
        this._baseUrl = options.baseUrl;
        this._headers = options.headers;
    }
    
    async getInitialCards(): Promise<CardData[]> {
        const res = await fetch(`${this._baseUrl}/cards/`, {
            headers: this._headers,
        });
        if (res.ok) {
            const result = await res.json();
            return result;
        } else {
            throw new Error(`${res.status}`);
        }
    }

    async getUserInfo(): Promise<UserData> {
        const res = await fetch(`${this._baseUrl}/users/me`, {
            headers: this._headers,
        });
        if (res.ok) {
            const result = await res.json();
            return result;
        } else {
            throw new Error(`${res.status}`);
        }
    }

    async updateUserInfo(data: UserFormData): Promise<UserData> {
        const res = await fetch(`${this._baseUrl}/users/me`, {
            method: "PATCH",
            headers: this._headers,
            body: JSON.stringify({
                name: data.name,
                about: data.about,
            }),
        });
        
        if (res.ok) {
            const result = await res.json();
            return result;
        } else {
            throw new Error(`${res.status}`);
        }
    }
    

    async addCard(data: CardFormData): Promise<CardData> {
        const res = await fetch(`${this._baseUrl}/cards/`, {
            method: "POST",
            headers: this._headers,
            body: JSON.stringify({
                name: data.name,
                link: data.link,
            }),
        });
        if (res.ok) {
            const result = await res.json();
            return result;
        } else {
            throw new Error(`${res.status}`);
        }
    }

    async deleteCard(cardId: string): Promise<void> {
        const res = await fetch(`${this._baseUrl}/cards/${cardId}`, {
            method: "DELETE",
            headers: this._headers,
        });
        if (!res.ok) {
            throw new Error(`${res.status}`);
        }
    }

    async changeLikeStatus(cardId: string, isLiked: boolean): Promise<CardData> {
        const method = isLiked ? "DELETE" : "PUT";

        const res = await fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
            method: method,
            headers: this._headers,
        });

        if (res.ok) {
            const result = await res.json();
            return result;
        } else {
            throw new Error(`${res.status}`);
        }
    }

    async updateAvatar(link: string): Promise<UserData> {
        const res = await fetch(`${this._baseUrl}/users/me/avatar`, {
            method: "PATCH",
            headers: this._headers,
            body: JSON.stringify({
                avatar: link,
            }),
        });
        if (res.ok) {
            const result = await res.json();
            return result;
        } else {
            throw new Error(`${res.status}`);
        }
    }
}
    
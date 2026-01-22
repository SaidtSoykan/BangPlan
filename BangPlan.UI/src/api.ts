// --- TİP TANIMLARI ---
export interface TodoItem {
    id: number;
    title: string;
    isCompleted: boolean;
    createdAt?: string;
}

export interface LoginResponse {
    token: string;
    user: {
        fullName: string;
        email: string;
    };
}

// --- API AYARLARI ---
const API_BASE_URL = "http://localhost:5000/api";

// Yardımcı Fonksiyon: Token varsa Header'a ekle
const getHeaders = () => {
    const token = localStorage.getItem("token");
    return {
        "Content-Type": "application/json",
        // Eğer token varsa 'Bearer eyJhbGci...' formatında ekle, yoksa boş bırak
        ...(token ? { "Authorization": `Bearer ${token}` } : {})
    };
};

export const api = {
    // --- AUTH İŞLEMLERİ ---
    register: async (fullName: string, email: string, password: string) => {
        const response = await fetch(`${API_BASE_URL}/Auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ fullName, email, password }),
        });
        if (!response.ok) {
            const error = await response.json();
            // Backend'den gelen hatayı yakala (Örn: Şifre çok kısa)
            throw new Error(error.title || "Kayıt başarısız");
        }
        return response.json();
    },

    login: async (email: string, password: string): Promise<LoginResponse> => {
        const response = await fetch(`${API_BASE_URL}/Auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) throw new Error("Giriş başarısız! Bilgileri kontrol et.");
        return response.json();
    },

    // --- TODO İŞLEMLERİ (Artık Token Korumalı) ---
    getTodos: async (): Promise<TodoItem[]> => {
        const response = await fetch(`${API_BASE_URL}/Todo`, {
            headers: getHeaders() // <-- TOKEN BURADA EKLENİYOR
        });
        if (response.status === 401) throw new Error("Unauthorized");
        if (!response.ok) throw new Error("Veriler çekilemedi");
        return response.json();
    },

    createTodo: async (title: string): Promise<TodoItem> => {
        const response = await fetch(`${API_BASE_URL}/Todo`, {
            method: "POST",
            headers: getHeaders(), // <-- TOKEN EKLENDİ
            body: JSON.stringify({ title, isCompleted: false }),
        });
        if (!response.ok) throw new Error("Ekleme başarısız");
        return response.json();
    },

    updateTodo: async (todo: TodoItem): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/Todo/${todo.id}`, {
            method: "PUT",
            headers: getHeaders(), // <-- TOKEN EKLENDİ
            body: JSON.stringify(todo),
        });
        if (!response.ok) throw new Error("Güncelleme başarısız");
    },

    deleteTodo: async (id: number): Promise<void> => {
        const response = await fetch(`${API_BASE_URL}/Todo/${id}`, {
            method: "DELETE",
            headers: getHeaders(), // <-- TOKEN EKLENDİ
        });
        if (!response.ok) throw new Error("Silme başarısız");
    }
};
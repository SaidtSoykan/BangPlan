import { useEffect, useState } from 'react';
// DÜZELTME: TodoItem'ı buradan sildik, sadece api'yi alıyoruz.
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import '../App.css';

// --- ÇÖZÜM: Tipi direkt buraya tanımlıyoruz ---
// Artık import hatası vermesi imkansız.
interface TodoItem {
    id: number;
    title: string;
    isCompleted: boolean;
    createdAt?: string;
}

export default function Dashboard() {
    // --- Auth Entegrasyonu ---
    const { user, logout } = useAuth();

    // --- State Yönetimi ---
    const [todos, setTodos] = useState<TodoItem[]>([]);
    const [newTodoTitle, setNewTodoTitle] = useState("");
    const [loading, setLoading] = useState(true);

    // --- Verileri Çekme ---
    useEffect(() => {
        loadTodos();
    }, []);

    const loadTodos = async () => {
        try {
            const data = await api.getTodos();
            // Gelen veriyi zorla bizim tipimize çeviriyoruz
            setTodos(data as unknown as TodoItem[]);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    // --- İşlem Fonksiyonları ---
    const handleAddTodo = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTodoTitle.trim()) return;

        try {
            const newTodo = await api.createTodo(newTodoTitle);
            setTodos([newTodo as unknown as TodoItem, ...todos]);
            setNewTodoTitle("");
        } catch (error) {
            alert("Ekleme başarısız!");
        }
    };

    const handleToggleTodo = async (todo: TodoItem) => {
        const updatedTodos = todos.map(t =>
            t.id === todo.id ? { ...t, isCompleted: !t.isCompleted } : t
        );
        setTodos(updatedTodos);

        try {
            await api.updateTodo({ ...todo, isCompleted: !todo.isCompleted });
        } catch (error) {
            loadTodos();
        }
    };

    const handleDeleteTodo = async (id: number) => {
        if (!confirm("Bu görevi silmek istediğinize emin misiniz?")) return;

        try {
            await api.deleteTodo(id);
            setTodos(todos.filter(t => t.id !== id));
        } catch (error) {
            alert("Silme başarısız!");
        }
    };

    // --- Arayüz ---
    return (
        <div className="app-container">
            <div className="todo-card">

                {/* Header */}
                <div className="header">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h1 style={{ fontSize: '22px', margin: 0 }}>
                                Merhaba, {user?.fullName || 'Kullanıcı'}! 👋
                            </h1>
                            <p style={{ margin: '5px 0 0', opacity: 0.9, fontSize: '14px' }}>
                                Planlarını Yönet
                            </p>
                        </div>
                        <button
                            onClick={logout}
                            style={{
                                backgroundColor: 'rgba(255,255,255,0.2)',
                                border: '1px solid rgba(255,255,255,0.3)',
                                color: 'white',
                                padding: '8px 15px',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '14px',
                                fontWeight: '600',
                                transition: 'background-color 0.2s'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)'}
                            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                        >
                            Çıkış Yap
                        </button>
                    </div>
                </div>

                <div className="content">
                    {/* Form */}
                    <form onSubmit={handleAddTodo} className="todo-form">
                        <input
                            type="text"
                            className="todo-input"
                            value={newTodoTitle}
                            onChange={(e) => setNewTodoTitle(e.target.value)}
                            placeholder="Yeni bir görev ekle..."
                        />
                        <button type="submit" className="add-btn" disabled={!newTodoTitle.trim()}>
                            EKLE
                        </button>
                    </form>

                    {/* Liste */}
                    {loading && <p className="status-msg">Veriler yükleniyor...</p>}
                    {!loading && todos.length === 0 && (
                        <p className="status-msg">Henüz bir görev yok. Hadi başlayalım! ✨</p>
                    )}

                    <ul className="todo-list">
                        {todos.map((todo) => (
                            <li key={todo.id} className="todo-item">
                                <div className="todo-content">
                                    <input
                                        type="checkbox"
                                        className="checkbox"
                                        checked={todo.isCompleted}
                                        onChange={() => handleToggleTodo(todo)}
                                    />
                                    <span className={`todo-text ${todo.isCompleted ? 'completed' : ''}`}>
                                        {todo.title}
                                    </span>
                                </div>

                                <button
                                    className="delete-btn"
                                    onClick={() => handleDeleteTodo(todo.id)}
                                    title="Sil"
                                >
                                    🗑️
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
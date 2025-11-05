// import React, { useEffect, useState, createContext, useContext } from 'react';

// // ==========================
// // 1️⃣ Foydalanuvchi modeli
// // ==========================
// interface User {
//   id: string;
//   firstName: string;
//   lastName: string;
//   email: string;
//   role: 'jobseeker' | 'employer';
//   location: string;
// }

// // ==========================
// // 2️⃣ Signup ma'lumotlari
// // ==========================
// interface SignupData {
//   firstName: string;
//   lastName: string;
//   email: string;
//   password: string;
//   role: 'jobseeker' | 'employer';
//   location: string;
// }

// // ==========================
// // 3️⃣ Auth kontekst turi
// // ==========================
// interface AuthContextType {
//   user: User | null;
//   login: (email: string, password: string) => Promise<void>;
//   signup: (data: SignupData) => Promise<void>;
//   logout: () => void;
//   isAuthenticated: boolean;
// }

// // ==========================
// // 4️⃣ Kontekst yaratish
// // ==========================
// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// // ==========================
// // 5️⃣ AuthProvider komponenti
// // ==========================
// export function AuthProvider({ children }: { children: React.ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);

//   // --------------------------
//   // 🔹 Sahifa yangilansa — localStorage dan userni olish
//   // --------------------------
//   useEffect(() => {
//     const savedUser = localStorage.getItem('user');
//     if (savedUser) {
//       setUser(JSON.parse(savedUser));
//     }
//   }, []);

//   // --------------------------
//   // 🔹 Login funksiyasi
//   // --------------------------
//   const login = async (email: string, password: string) => {
//     // Bu joyda hozircha backend yo‘q, shuning uchun mock ma’lumot
//     const mockUser: User = {
//       id: '1',
//       firstName: 'Barchinoy',
//       lastName: 'Saydullayeva',
//       email,
//       role: 'jobseeker',
//       location: 'Samarqand'
//     };

//     // State va localStorage ga saqlaymiz
//     setUser(mockUser);
//     localStorage.setItem('user', JSON.stringify(mockUser));
//   };

//   // --------------------------
//   // 🔹 Ro‘yxatdan o‘tish funksiyasi
//   // --------------------------
//   const signup = async (data: SignupData) => {
//     const newUser: User = {
//       id: Date.now().toString(),
//       firstName: data.firstName,
//       lastName: data.lastName,
//       email: data.email,
//       role: data.role,
//       location: data.location
//     };

//     setUser(newUser);
//     localStorage.setItem('user', JSON.stringify(newUser));
//   };

//   // --------------------------
//   // 🔹 Logout funksiyasi
//   // --------------------------
//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('user');
//   };

//   // --------------------------
//   // 🔹 Kontekst qiymati
//   // --------------------------
//   const value: AuthContextType = {
//     user,
//     login,
//     signup,
//     logout,
//     isAuthenticated: !!user
//   };

//   // --------------------------
//   // 🔹 Provider orqali bolalarni o‘rash
//   // --------------------------
//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// // ==========================
// // 6️⃣ useAuth custom hook
// // ==========================
// export function useAuth() {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within AuthProvider');
//   return context;
// }



import React, { useEffect, useState, createContext, useContext } from 'react';

// ==========================
// 1️⃣ Foydalanuvchi modeli
// ==========================
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'jobseeker' | 'employer';
  location: string;
}

// ==========================
// 2️⃣ Signup ma'lumotlari
// ==========================
interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: 'jobseeker' | 'employer';
  location: string;
}

// ==========================
// 3️⃣ Auth kontekst turi
// ==========================
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<User>;
  signup: (data: SignupData) => Promise<User>;
  logout: () => void;
  isAuthenticated: boolean;
}

// ==========================
// 4️⃣ Kontekst yaratish
// ==========================
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ==========================
// 5️⃣ AuthProvider komponenti
// ==========================
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // 🔹 Sahifa yangilansa — localStorage dan userni olish
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 🔹 Login
  const login = async (email: string, password: string) => {
    const mockUser: User = {
      id: '1',
      firstName: 'Aziz',
      lastName: 'Karimov',
      email,
      role: 'jobseeker',
      location: 'Toshkent'
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));

    return mockUser; // ✅ qaytaramiz
  };

  // 🔹 Signup
  const signup = async (data: SignupData) => {
    const newUser: User = {
      id: Date.now().toString(),
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      role: data.role,
      location: data.location
    };

    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));

    return newUser; // ✅ signup user qaytaradi
  };

  // 🔹 Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // 🔹 Kontekst qiymati
  const value: AuthContextType = {
    user,
    login,
    signup,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ==========================
// 6️⃣ useAuth custom hook
// ==========================
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

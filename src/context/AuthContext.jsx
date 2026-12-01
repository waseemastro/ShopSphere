// import { createContext, useContext, useState } from "react";


// const AuthContext = createContext(null);

// function getSavedUsers() {
//     try {
//         const savedUsers = localStorage.getItem("registeredUsers");
//         return savedUsers ? JSON.parse(savedUsers) : [];
//     } catch {
//         return [];
//     }
// }

// function getSavedUser() {
//     try {
//         const savedUser = localStorage.getItem("user");
//         return savedUser ? JSON.parse(savedUser) : null;
//     } catch {
//         localStorage.removeItem("user");
//         return null;
//     }
// }

// export function AuthProvider({ children }) {
//     const [user, setUser] = useState(getSavedUser);

//     // Registe a new user
//     function register(name, email, password) {
//         const users = getSavedUser();
//         const normalizedEmail = email.trim().toLowerCase();

//         const existingUser = users.find(
//             (item) => item.email.toLowerCase() === normalizedEmail
//         );

//         if (existingUser) {
//             return {
//                 success: false,
//                 message: "This email is already registered. "
//             };
//         }

//         const newUser = {
//             name: name.trim(),
//             email: normalizedEmail,
//             password: password
//         };

//         users.push(newUser);

//         localStorage.setItem("registeredUsers", JSON.stringify(users));

//         const userData = {
//             name: newUser.name,
//             email: newUser.email
//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         return {
//             success: true
//         };
//     }

//     // Login an existing user
//     function login(email, password) {
//         const users = getSavedUser();
//         const normalizedEmail = email.trim().toLowerCase();

//         const existingUser = user.find(
//             (item) => item.email.toLowerCase() === normalizedEmail
//         );

//         if(!existingUser) {
//             return {
//                 success: false,
//                 message: "No account found with this email."
//             };
//         }

//         if (existingUser.password !== password) {
//             return {
//                 success: false,
//                 message: "Incorrect password. please try again."
//             };
//         }

//         const userData = {
//             name: existingUser.name,
//             email: existingUser.email
//         };

//         localStorage.setItem("user", JSON.stringify(userData));
//         setUser(userData);

//         return {
//             success: true
//         };
//     }

//     // Logout current user
//     function logout() {
//         localStorage.removeItem("user");
//         setUser(null);
//     }

//     return (
//         <AuthContext.Provider value={{ user, register, login, logout }}>
//             {children}
//         </AuthContext.Provider>
//     );
// }

// export function useAuth() {
//     const context = useContext(AuthContext);

//     if (!context) {
//         throw new Error("useAuth must be used inside AuthProvider");
//     }

//     return context;
// }



import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

function getSavedUsers() {
    try {
        const savedUsers = localStorage.getItem("registeredUsers");
        return savedUsers ? JSON.parse(savedUsers) : [];
    } catch {
        return [];
    }
}

function getSavedUser() {
    try {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    } catch {
        localStorage.removeItem("user");
        return null;
    }
}

export function AuthProvider({ children }) {

    const [user, setUser] = useState(getSavedUser);

    // Register a new user
    function register(name, email, password) {

        const users = getSavedUsers();
        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = users.find(
            (item) => item.email.toLowerCase() === normalizedEmail
        );

        if (existingUser) {
            return {
                success: false,
                message: "This email is already registered."
            };
        }

        const newUser = {
            name: name.trim(),
            email: normalizedEmail,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("registeredUsers", JSON.stringify(users));

        const userData = {
            name: newUser.name,
            email: newUser.email
        };

        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);

        return {
            success: true
        };
    }

    // Login an existing user
    function login(email, password) {

        const users = getSavedUsers();
        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = users.find(
            (item) => item.email.toLowerCase() === normalizedEmail
        );

        if (!existingUser) {
            return {
                success: false,
                message: "No account found with this email."
            };
        }

        if (existingUser.password !== password) {
            return {
                success: false,
                message: "Incorrect password. Please try again."
            };
        }

        const userData = {
            name: existingUser.name,
            email: existingUser.email
        };

        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);

        return {
            success: true
        };
    }

    // Logout current user
    function logout() {
        localStorage.removeItem("user");
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}

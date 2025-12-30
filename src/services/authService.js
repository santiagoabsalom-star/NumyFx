const url="http://localhost:3050/api/auth";

export async function loginRequest(email, password) {
    const response = await fetch(url+"/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        throw new Error("Credenciales inválidas");
    }

    return response.json();
}

export async function registerRequest(name, password) {
    const response = await fetch(url+"/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, password }),
    });

    if (!response.ok) {
        throw new Error("Error al registrar el usuario");
    }

    return response.json();
}
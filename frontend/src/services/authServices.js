const API_URL = import.meta.env.VITE_API_URL;

// Sign up a new user
export async function signUp(name, email, password) {
  try {
    const res = await fetch(`${API_URL}/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return { success: true, message: data.message };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

// Sign in an existing user
export async function signIn(email, password) {
  try {
    const res = await fetch(`${API_URL}/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return { success: true, message: data.message };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

// Sign out the current user
export async function signOut() {
  try {
    const res = await fetch(`${API_URL}/auth/signout`, {
      method: "POST",
      credentials: "include",
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return { success: true };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

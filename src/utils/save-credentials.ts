interface PasswordCredential {
  id: string;
  password: string;
  name?: string;
  iconURL?: string;
  type: "password";
}

export async function saveCredentials(email: string, password: string) {
  if (navigator.credentials) {
    try {
      const cred: PasswordCredential = {
        id: email,
        password: password,
        type: "password",
      };

      await navigator.credentials.store(cred);
    } catch (error) {
      console.log("Error al almacenar las credenciales");
    }
  }
}

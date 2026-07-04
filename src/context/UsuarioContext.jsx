import { createContext, useState, useContext } from "react";

// 1. Creamos el contexto
const UsuarioContext = createContext();

// 2. Creamos el "Provider": envuelve la app y le da acceso al estado del usuario
export function UsuarioProvider({ children }) {
  const [usuario, setUsuario] = useState(null); // null = nadie ha iniciado sesión

  const iniciarSesion = (nombre) => {
    setUsuario(nombre);
  };

  const cerrarSesion = () => {
    setUsuario(null);
  };

  return (
    <UsuarioContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </UsuarioContext.Provider>
  );
}

// 3. Hook personalizado para usar el contexto fácilmente en cualquier componente
export function useUsuario() {
  return useContext(UsuarioContext);
}
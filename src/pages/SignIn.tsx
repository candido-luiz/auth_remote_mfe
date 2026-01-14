// remote/src/pages/SignIn.tsx
import { useNavigate, Link } from 'react-router';

export const SignIn = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Logando...");
    // Após o login, você poderia navegar para o dashboard do Host
    // navigate('/dashboard'); 
  };

  return (
    <div className="auth-card">
      <h2>Entrar</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Senha" required />
        <button type="submit">Acessar</button>
      </form>
      <p>Novo por aqui? <Link to="/signup">Crie uma conta</Link></p>
    </div>
  );
};
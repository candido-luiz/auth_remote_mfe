import React from 'react';
import { type RouteObject, Link, Outlet } from 'react-router';
import { SignIn } from '../pages/SignIn';
// Componentes de Página (Exemplos rápidos)


const SignUp = () => (
  <div>
    <h2>Sign Up</h2>
    <form>
      <input type="text" placeholder="Nome" /><br />
      <input type="email" placeholder="Email" /><br />
      <input type="password" placeholder="Senha" /><br />
      <button type="submit">Cadastrar</button>
    </form>
    <p>Já tem conta? <Link to="/signin">Fazer login</Link></p>
  </div>
);

// Layout interno do Auth (Opcional)
const AuthLayout = () => (
  <div style={{ padding: '20px', border: '1px solid #ccc' }}>
    <header><h3>Auth Micro-Frontend</h3></header>
    <Outlet />
  </div>
);

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <SignIn />, // Rota padrão redireciona ou mostra login
      },
      {
        path: 'signin',
        element: <SignIn />,
      },
      {
        path: 'signup',
        element: <SignUp />,
      },
    ],
  },
];
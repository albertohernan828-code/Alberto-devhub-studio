import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Lock, Sun, Moon } from 'lucide-react';
import skyfallCrystal from '../assets/skyfall-crystal.png';
import { BrandMark } from '../components/layout/AppShell.jsx';

export function AuthPage({ theme, onToggleTheme, onSignIn, onSignUp, notify }) {
  const [signup, setSignup] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      if (signup) {
        const res = await onSignUp({ email, password, fullName });
        if (res?.needsEmailConfirmation) {
          notify?.('Revisa tu correo electrónico para confirmar tu cuenta.', false);
        } else {
          notify?.('Cuenta creada correctamente. Bienvenido a DevHub Studio.', false);
        }
      } else {
        await onSignIn({ email, password });
      }
    } catch (err) {
      notify?.(err.message || 'No se pudo autenticar la sesión.', true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="studio-canvas auth-page">
      <div className="ambient-halos" aria-hidden="true">
        <div className="halo halo-1" />
        <div className="halo halo-2" />
      </div>

      <div style={{ position: 'relative', zIndex: 1, width: 'min(100%, 980px)', display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <BrandMark />
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Cambiar tema visual"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        <motion.div
          className="auth-grid"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span className="eyebrow">SKYFALL EDITION · ESPACIO PRIVADO</span>
            <h1 className="hero-title" style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.75rem)' }}>
              Tu universo de <span className="accent-em">ingeniería</span> y diseño frontend.
            </h1>
            <p className="muted-text">
              Centraliza tus recursos técnicos, proyectos personales, favoritos y rutas de aprendizaje
              en un espacio privado sincronizado con Supabase.
            </p>
            <div className="hero-visual" style={{ maxHeight: 220 }}>
              <img src={skyfallCrystal} alt="Identidad visual DevHub Studio Skyfall" />
              <div className="hero-visual-overlay" aria-hidden="true" />
            </div>
          </section>

          <section className="auth-card">
            <div className="segmented" role="tablist" aria-label="Modo de acceso">
              <button
                type="button"
                role="tab"
                aria-selected={!signup}
                className={`segmented-btn ${!signup ? 'active' : ''}`}
                onClick={() => setSignup(false)}
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={signup}
                className={`segmented-btn ${signup ? 'active' : ''}`}
                onClick={() => setSignup(true)}
              >
                Crear cuenta
              </button>
            </div>

            <div>
              <h2 className="panel-title">
                {signup ? 'Crea tu espacio privado' : 'Bienvenido de nuevo'}
              </h2>
              <p className="muted-text" style={{ marginTop: 4 }}>
                {signup
                  ? 'Configura tu perfil y comienza a organizar tu biblioteca.'
                  : 'Ingresa tus credenciales para sincronizar tu biblioteca.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {signup && (
                <label className="field">
                  <span className="field-label">Nombre completo</span>
                  <input
                    className="input"
                    required
                    maxLength={120}
                    placeholder="Alex Rivera"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    autoComplete="name"
                  />
                </label>
              )}

              <label className="field">
                <span className="field-label">Correo electrónico</span>
                <input
                  className="input"
                  type="email"
                  required
                  placeholder="nombre@estudio.dev"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </label>

              <label className="field">
                <span className="field-label">Contraseña</span>
                <div style={{ position: 'relative' }}>
                  <input
                    className="input"
                    type={showPass ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={signup ? 'new-password' : 'current-password'}
                    style={{ paddingRight: 42 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    aria-label={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    style={{
                      position: 'absolute',
                      right: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: 'var(--ink-muted)',
                      padding: 6
                    }}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>

              <button type="submit" className="btn btn-primary" disabled={busy}>
                {busy ? 'Procesando…' : signup ? 'Crear cuenta privada' : 'Acceder al workspace'}
              </button>
            </form>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
              <Lock size={14} style={{ color: 'var(--accent-success)', flex: 'none' }} />
              <span className="font-mono-label muted-text">
                Autenticación privada protegida con RLS en Supabase
              </span>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}

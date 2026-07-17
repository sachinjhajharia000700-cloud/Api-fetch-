import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { X, Eye, EyeOff, Lock, Mail, User, Sparkles, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { loginUser, registerUser, clearAuthError } from '../redux/authSlice';
import { setAuthOpen } from '../redux/uiSlice';

function AuthModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.isAuthOpen);
  const { currentUser, error, loading } = useSelector((state) => state.auth);

  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [justLoggedIn, setJustLoggedIn] = useState(false);

  // Clear errors when toggling modes
  useEffect(() => {
    dispatch(clearAuthError());
    setValidationError('');
  }, [isRegister, dispatch]);

  // Handle successful authentication side effect
  useEffect(() => {
    if (currentUser && isOpen && !justLoggedIn) {
      setJustLoggedIn(true);
      setSuccessMessage(isRegister ? 'Account created successfully!' : `Welcome back, ${currentUser.name}!`);
      
      const timer = setTimeout(() => {
        dispatch(setAuthOpen(false));
        // Reset states
        setEmail('');
        setPassword('');
        setName('');
        setUsername('');
        setConfirmPassword('');
        setSuccessMessage('');
        setJustLoggedIn(false);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [currentUser, isOpen, isRegister, dispatch, justLoggedIn]);

  // Handle overlay click to close
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && !loading) {
      dispatch(setAuthOpen(false));
    }
  };

  // Close modal on Escape key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) dispatch(setAuthOpen(false));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, loading, dispatch]);

  if (!isOpen) return null;

  // Form Validations
  const validateEmail = (val) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const getPasswordStrength = (pass) => {
    if (!pass) return { score: 0, label: '', color: 'bg-border-custom' };
    let score = 0;
    if (pass.length >= 6) score += 1;
    if (pass.length >= 10) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    switch (score) {
      case 1: return { score: 20, label: 'Weak', color: 'bg-danger' };
      case 2: return { score: 40, label: 'Fair', color: 'bg-warning' };
      case 3: return { score: 60, label: 'Good', color: 'bg-accent' };
      case 4: return { score: 80, label: 'Strong', color: 'bg-primary' };
      case 5: return { score: 100, label: 'Excellent', color: 'bg-success' };
      default: return { score: 0, label: '', color: 'bg-border-custom' };
    }
  };

  const passwordStrength = getPasswordStrength(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');
    dispatch(clearAuthError());

    // Basic Validation
    if (!email || !password) {
      setValidationError('Please fill in all required fields.');
      return;
    }

    if (!validateEmail(email)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters.');
      return;
    }

    if (isRegister) {
      if (!name) {
        setValidationError('Please enter your full name.');
        return;
      }
      if (password !== confirmPassword) {
        setValidationError('Passwords do not match.');
        return;
      }

      dispatch(registerUser({ email, username, name, password }));
    } else {
      dispatch(loginUser({ email, password }));
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-[6px] z-[300] flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]"
      onClick={handleOverlayClick}
    >
      <div className="bg-bg-surface border border-border-custom w-full max-w-[460px] rounded-2xl shadow-2xl overflow-hidden animate-[scaleIn_0.3s_cubic-bezier(0.16,1,0.3,1)] relative flex flex-col">
        
        {/* Success Overlay */}
        {successMessage && (
          <div className="absolute inset-0 bg-bg-surface/95 backdrop-blur-[4px] z-50 flex flex-col items-center justify-center p-8 text-center animate-[fadeIn_0.2s_ease-out]">
            <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center mb-4 animate-[bounce_0.5s_ease-out]">
              <CheckCircle2 size={40} />
            </div>
            <h3 className="text-xl font-bold text-text-primary m-0 mb-2">Authentication Successful</h3>
            <p className="text-text-secondary m-0 text-sm">{successMessage}</p>
            <div className="flex items-center gap-1 text-accent font-semibold text-xs tracking-wider uppercase mt-4">
              <Sparkles size={12} className="animate-pulse" />
              <span>Sachika Luxe VIP</span>
            </div>
          </div>
        )}

        {/* Modal Header */}
        <div className="p-6 pb-4 flex justify-between items-center border-b border-border-custom">
          <div className="flex items-center gap-2">
            <Sparkles className="text-accent animate-sparkle-pulse" size={18} />
            <h2 className="text-lg font-bold m-0 font-sans tracking-wide text-text-primary">
              {isRegister ? 'Join Sachika Luxe' : 'Sachika Luxe Sign In'}
            </h2>
          </div>
          {!loading && (
            <button 
              className="bg-none border-0 text-text-secondary cursor-pointer p-1.5 rounded-full flex items-center justify-center hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150" 
              onClick={() => dispatch(setAuthOpen(false))}
              aria-label="Close authentication modal"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          
          {/* Error Alert */}
          {(validationError || error) && (
            <div className="p-3.5 bg-danger/10 text-danger rounded-lg flex items-start gap-2.5 text-xs font-medium animate-[shake_0.4s_ease-in-out]">
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              <span>{validationError || error}</span>
            </div>
          )}

          {isRegister && (
            <>
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-text-secondary">Full Name</label>
                <div className="relative flex items-center">
                  <User className="absolute left-3.5 text-text-muted" size={16} />
                  <input
                    type="text"
                    required
                    placeholder="E.g., Victoria Admin"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={loading}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border-custom bg-bg-app text-text-primary font-sans text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20 focus:bg-bg-surface transition-all duration-150"
                  />
                </div>
              </div>

              {/* Username (Optional/Suggested) */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-text-secondary">Username (Optional)</label>
                <div className="relative flex items-center">
                  <User className="absolute left-3.5 text-text-muted" size={16} />
                  <input
                    type="text"
                    placeholder="E.g., victoria_luxe"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    disabled={loading}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border-custom bg-bg-app text-text-primary font-sans text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20 focus:bg-bg-surface transition-all duration-150"
                  />
                </div>
              </div>
            </>
          )}

          {/* Email Address */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-text-secondary font-sans">Email Address</label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3.5 text-text-muted" size={16} />
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border-custom bg-bg-app text-text-primary font-sans text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20 focus:bg-bg-surface transition-all duration-150"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-text-secondary font-sans">Password</label>
              {!isRegister && (
                <button
                  type="button"
                  onClick={() => alert('Mock password reset: For testing, use admin@luxe.com / password123')}
                  className="text-xs text-primary hover:text-primary-hover font-semibold bg-none border-0 cursor-pointer p-0"
                >
                  Forgot?
                </button>
              )}
            </div>
            <div className="relative flex items-center">
              <Lock className="absolute left-3.5 text-text-muted" size={16} />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder={isRegister ? 'Create a secure password' : 'Enter your password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-border-custom bg-bg-app text-text-primary font-sans text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20 focus:bg-bg-surface transition-all duration-150"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 bg-none border-0 text-text-muted hover:text-text-primary cursor-pointer p-1 rounded flex items-center justify-center transition-colors duration-150"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Password Strength Indicator (Register only) */}
            {isRegister && password && (
              <div className="mt-1 flex flex-col gap-1 animate-[fadeIn_0.15s_ease-out]">
                <div className="flex justify-between text-[10px] font-bold text-text-secondary">
                  <span>Password Strength</span>
                  <span className={
                    passwordStrength.label === 'Weak' || passwordStrength.label === 'Fair' 
                      ? 'text-danger' 
                      : passwordStrength.label === 'Good' 
                      ? 'text-accent' 
                      : 'text-success'
                  }>
                    {passwordStrength.label}
                  </span>
                </div>
                <div className="w-full h-1 bg-border-custom rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${passwordStrength.color}`} 
                    style={{ width: `${passwordStrength.score}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password (Register only) */}
          {isRegister && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-text-secondary">Confirm Password</label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3.5 text-text-muted" size={16} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Repeat your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border-custom bg-bg-app text-text-primary font-sans text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20 focus:bg-bg-surface transition-all duration-150"
                />
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 bg-gradient-to-r from-primary to-accent text-white font-semibold text-sm p-3 rounded-lg cursor-pointer text-center shadow-[0_4px_10px_rgba(99,102,241,0.2)] transition-all duration-200 hover:translate-y-[-1px] hover:shadow-[0_6px_15px_rgba(99,102,241,0.3)] flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <RefreshCw size={16} className="animate-spin" />
                <span>Processing...</span>
              </>
            ) : (
              <span>{isRegister ? 'Create Account' : 'Sign In'}</span>
            )}
          </button>
        </form>

        {/* Footer switch state */}
        <div className="p-6 pt-0 text-center border-t border-border-custom bg-bg-app/40 text-xs text-text-secondary font-sans flex items-center justify-center gap-1.5">
          <span>{isRegister ? 'Already have an account?' : "Don't have an account?"}</span>
          <button
            type="button"
            disabled={loading}
            onClick={() => setIsRegister(!isRegister)}
            className="text-primary hover:text-primary-hover font-bold bg-none border-0 cursor-pointer p-0 underline transition-all"
          >
            {isRegister ? 'Sign In' : 'Create Account'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthModal;

'use client';

import React from 'react';
import { login } from '@/lib/actions';

const LoginContainer: React.FC = () => {
    const [currentLoginType, setCurrentLoginType] = React.useState<'email' | 'username'>('email');

    const loginFormGroupHtml = React.useRef<HTMLDivElement>(null);
    const loginLabelHtml = React.useRef<HTMLLabelElement>(null);
    const loginIconHtml = React.useRef<SVGSVGElement | null>(null);
    const loginFieldHtml = React.useRef<HTMLInputElement | null>(null);
    const loginErrorHtml = React.useRef<HTMLDivElement>(null);
    
    const passwordFormGroupHtml = React.useRef<HTMLDivElement>(null);
    const passwordIconHtml = React.useRef<SVGSVGElement | null>(null);
    const passwordFieldHtml = React.useRef<HTMLInputElement | null>(null);
    const passwordErrorHtml = React.useRef<HTMLDivElement>(null);

    const emailOptionHtml = React.useRef<HTMLButtonElement>(null);
    const usernameOptionHtml = React.useRef<HTMLButtonElement>(null);

    const loginButtonHtml = React.useRef<HTMLButtonElement>(null);
    const loginFormHtml = React.useRef<HTMLFormElement>(null);

    const demoUsers = {
        student: {
            email: 'demo.student@mit.edu',
            username: 'demostudent',
            password: 'Demo123!'
        },
        admin: {
            email: 'admin@rutgers.edu',
            username: 'courseadmin',
            password: 'Admin456!'
        }
    };

    const fillDemo = (userType: 'student' | 'admin') => {
        const user = demoUsers[userType];

        if (loginFormGroupHtml.current && loginErrorHtml.current && passwordFormGroupHtml.current && passwordErrorHtml.current) {
            clearError(loginFormGroupHtml.current, loginErrorHtml.current);
            clearError(passwordFormGroupHtml.current, passwordErrorHtml.current);
        }

         if (loginFieldHtml.current && passwordFieldHtml.current) {
            loginFieldHtml.current.value = currentLoginType === 'email' ? user.email : user.username;
            passwordFieldHtml.current.value = user.password;
        }

       if (loginFieldHtml.current && passwordFieldHtml.current) {
           loginFieldHtml.current.style.background = 'rgba(76, 175, 80, 0.05)';
           passwordFieldHtml.current.style.background = 'rgba(76, 175, 80, 0.05)';
       }

        setTimeout(() => {
            if (loginFieldHtml.current && passwordFieldHtml.current) {
                loginFieldHtml.current.style.background = '';
                passwordFieldHtml.current.style.background = '';
            }
        }, 1000);
    };

    const switchLoginType = (type: 'email' | 'username') => {
        setCurrentLoginType(type);

        if (loginFormGroupHtml.current && loginErrorHtml.current && passwordFormGroupHtml.current && passwordErrorHtml.current) {
            clearError(loginFormGroupHtml.current, loginErrorHtml.current);
            clearError(passwordFormGroupHtml.current, passwordErrorHtml.current);
        }

        if (loginFieldHtml.current && passwordFieldHtml.current) {
            loginFieldHtml.current.value = '';
            passwordFieldHtml.current.value = '';
        }

        if (emailOptionHtml.current && usernameOptionHtml.current) {
            emailOptionHtml.current.classList.toggle('active', type === 'email');
            usernameOptionHtml.current.classList.toggle('active', type === 'username');
        }

        if (loginFieldHtml.current && loginIconHtml.current && loginLabelHtml.current) {
            if (type === 'email') {
                loginLabelHtml.current.textContent = 'Email Address';
                loginFieldHtml.current.placeholder = 'Enter your email address';
                loginFieldHtml.current.type = 'email';
                loginIconHtml.current.innerHTML = `
                    <path d="M2 2A2 2 0 0 0 0 4v.5L8 8l8-3.5V4a2 2 0 0 0-2-2H2zm0 1h12a1 1 0 0 1 1 1v.217l-8 3.2-8-3.2V4a1 1 0 0 1 1-1z"/>
                    <path d="M0 4.5v7A2 2 0 0 0 2 13.5h12a2 2 0 0 0 2-2v-7L8 8.5 0 4.5z"/>
                `;
            } else {
                loginLabelHtml.current.textContent = 'Username';
                loginFieldHtml.current.placeholder = 'Enter your username';
                loginFieldHtml.current.type = 'text';
                loginIconHtml.current.innerHTML = `
                    <path d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H1s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C9.516 10.68 8.289 10 6 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
                `;
            }
        }
    };

    const togglePassword = () => {
        if (passwordFieldHtml.current && passwordIconHtml.current) {
            if (passwordFieldHtml.current.type === 'password') {
                passwordFieldHtml.current.type = 'text';
                passwordIconHtml.current.innerHTML = `
                <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
            `;
            } else {
                passwordFieldHtml.current.type = 'password';
                passwordIconHtml.current.innerHTML = `
                    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                `;
            }
        };
    };

    const showForgotPassword = () => {
        if (loginFieldHtml.current) {
            const value = loginFieldHtml.current.value.trim();
            const email = currentLoginType === 'email' ? value : '';
            const message = email ?
                `Password reset link would be sent to: ${email}\n\nCheck your email for reset instructions.` :
                'Password reset form would be displayed here.\n\nYou would enter your email to receive reset instructions.';
            alert(message);
        }
    };

    const showError = (group: HTMLDivElement | null, errorDiv: HTMLDivElement | null, message: string) => {
        if (group) {
            group.classList.add('error');
            group.classList.add('shake');
        }
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
        }
    };

    const clearError = (group: HTMLDivElement | null, errorDiv: HTMLDivElement | null) => {
        if (group) {
            group.classList.remove('error');
            group.classList.remove('shake');
        }
        if (errorDiv) {
            errorDiv.textContent = '';
            errorDiv.style.display = 'none';
        }
    };

    const validateLoginField = (value: string) => {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
            clearError(loginFormGroupHtml.current, loginErrorHtml.current);
            return false;
        }

        if (currentLoginType === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(trimmedValue)) {
                showError(loginFormGroupHtml.current, loginErrorHtml.current, 'Please enter a valid email address');
                return false;
            }
        } else {
            if (trimmedValue.length < 3) {
                showError(loginFormGroupHtml.current, loginErrorHtml.current, 'Please enter a valid username');
                return false;
            }
        }
        
        clearError(loginFormGroupHtml.current, loginErrorHtml.current);
        return true;
    }

    const validatePassword = (passwordField: string) => {
        if (!passwordField) {
            clearError(passwordFormGroupHtml.current, passwordErrorHtml.current);
            return false;
        }
        if (passwordField.length < 6) {
            showError(passwordFormGroupHtml.current, passwordErrorHtml.current, 'Password must be at least 6 characters long');
            return false;
        }
        clearError(passwordFormGroupHtml.current, passwordErrorHtml.current);
        return true;
    }

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const isValidLogin = validateLoginField(loginFieldHtml.current?.value || '');
        const isValidPassword = validatePassword(passwordFieldHtml.current?.value || '');
        if (!isValidLogin || !isValidPassword) {
            return;
        }
        
        if (!loginButtonHtml.current) return;
        loginButtonHtml.current.disabled = true;
        
        const spinner = loginButtonHtml.current.querySelector('#loadingSpinner') as HTMLElement | null;
        if (spinner) {
            spinner.style.display = 'inline-block';
        }

        const btnText = loginButtonHtml.current.querySelector('#btnText') as HTMLElement | null;
        if (btnText) {
            btnText.textContent = 'Signing in...';
        }

        e.currentTarget.submit();
    }

     React.useEffect(() => {
        const container = document.querySelector('.login-container') as HTMLElement | null;
        let mouseX = 0;
        let mouseY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            if (container) {
                mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
                mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
                container.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
            }
        };

        document.addEventListener('mousemove', handleMouseMove);

        // Add focus/blur effects to inputs
        const inputs = [loginFieldHtml.current, passwordFieldHtml.current]
        const handleFocus = function(this: Element) {
            (this.parentElement as HTMLElement).style.transform = 'translateY(-2px)';
        };
        const handleBlur = function(this: Element) {
            (this.parentElement as HTMLElement).style.transform = 'translateY(0)';
        };
        inputs.forEach(input => {
            input?.addEventListener('focus', handleFocus);
            input?.addEventListener('blur', handleBlur);
        });

        // Auto-focus first input
        const focusTimeout = setTimeout(() => {
            loginFieldHtml.current?.focus();
        }, 500);

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            inputs.forEach(input => {
                input?.removeEventListener('focus', handleFocus);
                input?.removeEventListener('blur', handleBlur);
            });
            clearTimeout(focusTimeout);
        };
    }, []);

    return (
        <div>
            <div className="success-message" id="successMessage">
                🎉 Welcome back! Logged in successfully!
            </div>
            <div className="demo-user">
                <h4>🚀 Quick Demo Access</h4>
                <p>Try the platform instantly with demo credentials:</p>
                <div className="demo-credentials">
                    <button className="demo-btn" onClick={() => fillDemo('student')}>Demo Student</button>
                    <button className="demo-btn" onClick={() => fillDemo('admin')}>Demo Admin</button>
                </div>
            </div>
            <div className="login-options">
                <button ref={emailOptionHtml} className="option-btn active" onClick={() => switchLoginType('email')} id="emailOption">Email</button>
                <button ref={usernameOptionHtml} className="option-btn" onClick={() => switchLoginType('username')} id="usernameOption">Username</button>
            </div>
            <form action={login} onSubmit={onSubmit} className="login-form" ref={loginFormHtml} id="loginForm">

                <div ref={loginFormGroupHtml} className="form-group">
                    <label ref={loginLabelHtml} className="form-label" htmlFor="loginField" id="loginLabel">Email Address</label>
                    <input ref={loginFieldHtml} type="text" className="form-input" id="loginField" name="loginField" placeholder="Enter your email address" required onChange={(e) => validateLoginField(e.target.value)} />
                    <svg ref={loginIconHtml} className="input-icon" id="loginIcon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M2 2A2 2 0 0 0 0 4v.5L8 8l8-3.5V4a2 2 0 0 0-2-2H2zm0 1h12a1 1 0 0 1 1 1v.217l-8 3.2-8-3.2V4a1 1 0 0 1 1-1z"/>
                        <path d="M0 4.5v7A2 2 0 0 0 2 13.5h12a2 2 0 0 0 2-2v-7L8 8.5 0 4.5z"/>
                    </svg>
                    <div ref={loginErrorHtml} className="error-message" id="loginFieldError"></div>
                </div>

                <div ref={passwordFormGroupHtml} className="form-group">
                    <label className="form-label" htmlFor="password">Password</label>
                    <input ref={passwordFieldHtml} type="password" className="form-input" id="password" name="password" placeholder="Enter your password" required onChange={(e) => validatePassword(e.target.value)} />
                    <svg className="input-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
                    </svg>
                    <button type="button" className="password-toggle" onClick={togglePassword}>
                        <svg ref={passwordIconHtml} width="16" height="16" viewBox="0 0 16 16" fill="currentColor" id="eyeIcon">
                            <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                            <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                        </svg>
                    </button>
                   <div ref={passwordErrorHtml} className="error-message" id="passwordError"></div>
                </div>


                <div className="form-extras">
                    <label className="remember-me">
                        <input type="checkbox" className="remember-checkbox" id="rememberMe" name="rememberMe" />
                        <span className="remember-label">Remember me</span>
                    </label>
                    <a href="#" className="forgot-password" onClick={showForgotPassword}>Forgot password?</a>
                </div>

                <button ref={loginButtonHtml} type="submit" className="login-btn" id="loginBtn">
                    <span className="loading-spinner" id="loadingSpinner"></span>
                    <span id="btnText">Sign In</span>
                </button>
            </form>
        </div>
    );
};

export default LoginContainer;
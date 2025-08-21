'use client';

import React, { useCallback, useEffect, useRef } from 'react';
import { checkUserNameAvailability } from '@/lib/api';
import { signup } from '@/lib/actions';

const SignUpContainer: React.FC = () => {
    const firstNameFormHtml = React.useRef<HTMLDivElement | null>(null);
    const firstNameErrorHtml = React.useRef<HTMLDivElement | null>(null);
    const lastNameFormHtml = React.useRef<HTMLDivElement | null>(null);
    const lastNameErrorHtml = React.useRef<HTMLDivElement | null>(null);
    const userNameFormHtml = React.useRef<HTMLDivElement | null>(null);
    const userNameStatusHtml = React.useRef<HTMLDivElement | null>(null);
    const userNameErrorHtml = React.useRef<HTMLDivElement | null>(null);
    const emailFormHtml = React.useRef<HTMLDivElement | null>(null);
    const emailErrorHtml = React.useRef<HTMLDivElement | null>(null);
    const passwordFormHtml = React.useRef<HTMLDivElement | null>(null);
    const passwordStrengthHtml = React.useRef<HTMLDivElement | null>(null);
    const passwordStrengthTextHtml = React.useRef<HTMLDivElement | null>(null);
    const passwordErrorHtml = React.useRef<HTMLDivElement | null>(null);
    const confirmPasswordFormHtml = React.useRef<HTMLDivElement | null>(null);
    const confirmPasswordErrorHtml = React.useRef<HTMLDivElement | null>(null);
    const SignUpButtonHtml = React.useRef<HTMLButtonElement | null>(null);

    const validation = {
        firstName: false,
        lastName: false,
        username: false,
        email: false,
        password: false,
        confirmPassword: false,
        university: false,
        terms: false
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

    const validateName = (
        value: string,
        groupRef: HTMLDivElement | null,
        errorRef: HTMLDivElement | null,
        field: 'firstName' | 'lastName'
    ) => {
        if (!groupRef || !errorRef) return false;

        const trimmedValue = value.trim();

        if (trimmedValue.length === 0) {
            clearError(groupRef, errorRef);
            validation[field] = false;
            return false;
        }

        if (trimmedValue.length < 2) {
            showError(groupRef, errorRef, `${field === 'firstName' ? 'First' : 'Last'} name must be at least 2 characters long`);
            validation[field] = false;
            return false;
        }

        if (!/^[a-zA-Z\s'-]+$/.test(trimmedValue)) {
            showError(groupRef, errorRef, `${field === 'firstName' ? 'First' : 'Last'} name must only contain letters, spaces, and hyphens`);
            validation[field] = false;
            return false;
        }

        clearError(groupRef, errorRef);
        validation[field] = true;
        return true;
    };

    const validateFirstName = (value: string) => validateName(value, firstNameFormHtml.current, firstNameErrorHtml.current, 'firstName');

    const validateLastName = (value: string) => validateName(value, lastNameFormHtml.current, lastNameErrorHtml.current, 'lastName');

    const validateUsername = async (value: string) => {
        if (!userNameFormHtml.current || !userNameErrorHtml.current) return false;

        const trimmedValue = value.trim();

        if (trimmedValue.length === 0) {
            clearError(userNameFormHtml.current, userNameErrorHtml.current);
            validation.username = false;
            return false;
        }

        if (trimmedValue.length < 3) {
            showError(userNameFormHtml.current, userNameErrorHtml.current, 'Username must be at least 3 characters long');
            validation.username = false;
            return false;
        }

        if (trimmedValue.length > 20) {
            showError(userNameFormHtml.current, userNameErrorHtml.current, 'Username must be less than 20 characters');
            validation.username = false;
            return false;
        }

        if (!/^[a-zA-Z0-9_]+$/.test(trimmedValue)) {
            showError(userNameFormHtml.current, userNameErrorHtml.current, 'Username can only contain letters, numbers, and underscores');
            validation.username = false;
            return false;
        }

        const isAvailable = await checkUserNameAvailability(trimmedValue);

        if (!isAvailable) {
            userNameStatusHtml.current!.textContent = '❌ Taken';
            userNameStatusHtml.current!.classList.add('username-status', 'username-taken');
            validation.username = false;
            return false;
        }
        
        clearError(userNameFormHtml.current, userNameErrorHtml.current);
        userNameStatusHtml.current!.textContent = '✅ Available';
        userNameStatusHtml.current!.classList.add('username-status', 'username-available');
        validation.username = true;
        return true;
    };

    const validateEmail = (value: string) => {
        if (!emailFormHtml.current || !emailErrorHtml.current) return false;

        const trimmedValue = value.trim();

        if (trimmedValue.length === 0) {
            clearError(emailFormHtml.current, emailErrorHtml.current);
            validation.email = false;
            return false;
        }

        if (! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
            showError(emailFormHtml.current, emailErrorHtml.current, 'Please enter a valid email address');
            validation.email = false;
            return false;
        }

        const universityDomains = ['mit.edu', 'rutgers.edu', 'scarletmail.rutgers.edu'];
        const domain = trimmedValue.split('@')[1];

        if (!universityDomains.some(d => domain.endsWith(d))) {
            showError(emailFormHtml.current, emailErrorHtml.current, 'Please use your university email address (MIT or Rutgers)');
            validation.email = false;
            return false;
        }

        clearError(emailFormHtml.current, emailErrorHtml.current);
        validation.email = true;
        return true;
    };

    const updatePasswordStrength = (strength: number) => {
        if (!passwordStrengthHtml.current || !passwordStrengthTextHtml.current) return;

        if (strength == -1) {
            passwordStrengthHtml.current.classList.remove('strength-weak', 'strength-medium', 'strength-strong');
            passwordStrengthTextHtml.current.textContent = '';
        }

        switch (strength) {
            case 0:
            case 1:
            case 2:
                passwordStrengthHtml.current.classList.add('strength-weak');
                passwordStrengthTextHtml.current.classList.add('strength-weak-text');
                passwordStrengthTextHtml.current.textContent = 'Weak';
                break;
            case 3:
            case 4:
                passwordStrengthHtml.current.classList.add('strength-medium');
                passwordStrengthTextHtml.current.classList.add('strength-medium-text');
                passwordStrengthTextHtml.current.textContent = 'Medium';
                break;
            case 5:
                passwordStrengthHtml.current.classList.add('strength-strong');
                passwordStrengthTextHtml.current.classList.add('strength-strong-text');
                passwordStrengthTextHtml.current.textContent = 'Strong';
                break;
            default:
                passwordStrengthTextHtml.current.textContent = '';
        }
    }

    const validatePassword = (value: string) => {
        if (!passwordFormHtml.current || !passwordErrorHtml.current) return false;

        if (value.trim().length === 0) {
            clearError(passwordFormHtml.current, passwordErrorHtml.current);
            updatePasswordStrength(-1);
            validation.password = false;
            return false;
        }

        if (value.length < 8) {
            showError(passwordFormHtml.current, passwordErrorHtml.current, 'Password must be at least 8 characters long');
            updatePasswordStrength(0);
            validation.password = false;
            return false;
        }

        let strength = 0;
        if (value.length >= 8) strength++;
        if (/[a-z]/.test(value)) strength++;
        if (/[A-Z]/.test(value)) strength++;
        if (/[0-9]/.test(value)) strength++;
        if (/[^a-zA-Z0-9]/.test(value)) strength++;

        updatePasswordStrength(strength);
        
        if (strength < 3) {
            showError(passwordFormHtml.current, passwordErrorHtml.current, 'Password is too weak');
            validation.password = false;
            return false;
        }

        clearError(passwordFormHtml.current, passwordErrorHtml.current);
        validation.password = true;
        return true;
    }

    const validateConfirmPassword = (value: string) => {
        if (!confirmPasswordFormHtml.current || !confirmPasswordErrorHtml.current || !passwordFormHtml.current) return false;

        const passwordValue = (passwordFormHtml.current.querySelector('input') as HTMLInputElement).value;

        if (value.trim().length === 0) {
            clearError(confirmPasswordFormHtml.current, confirmPasswordErrorHtml.current);
            validation.confirmPassword = false;
            return false;
        }

        if (value !== passwordValue) {
            showError(confirmPasswordFormHtml.current, confirmPasswordErrorHtml.current, 'Passwords do not match');
            validation.confirmPassword = false;
            return false;
        }

        clearError(confirmPasswordFormHtml.current, confirmPasswordErrorHtml.current);
        validation.confirmPassword = true;
        return true;
    }

    const useDebounce = (callback: (value: string) => void, delay: number) => {
        const timeoutRef = useRef<NodeJS.Timeout | null>(null);
        
        useEffect(() => {
            return () => {
                if (timeoutRef.current) {
                    clearTimeout(timeoutRef.current);
                }
            };
        }, []);
        
        return useCallback((value: string) => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            timeoutRef.current = setTimeout(() => callback(value), delay);
        }, [callback, delay]);
    };

    const debouncedValidate = useDebounce(validateUsername, 500);

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const isFirstNameValid = validateFirstName((firstNameFormHtml.current?.querySelector('input') as HTMLInputElement).value);
        const isLastNameValid = validateLastName((lastNameFormHtml.current?.querySelector('input') as HTMLInputElement).value);
        const isUsernameValid = validateUsername((userNameFormHtml.current?.querySelector('input') as HTMLInputElement).value);
        const isEmailValid = validateEmail((emailFormHtml.current?.querySelector('input') as HTMLInputElement).value);
        const isPasswordValid = validatePassword((passwordFormHtml.current?.querySelector('input') as HTMLInputElement).value);
        const isConfirmPasswordValid = validateConfirmPassword((confirmPasswordFormHtml.current?.querySelector('input') as HTMLInputElement).value);

        if (!isFirstNameValid || !isLastNameValid || !isUsernameValid || !isEmailValid || !isPasswordValid || !isConfirmPasswordValid) {
            return;
        }

        if (!SignUpButtonHtml.current) return;
        SignUpButtonHtml.current.disabled = true;
        
        const spinner = SignUpButtonHtml.current.querySelector('#loadingSpinner') as HTMLElement | null;
        if (spinner) {
            spinner.style.display = 'inline-block';
        }

        const btnText = SignUpButtonHtml.current.querySelector('#btnText') as HTMLElement | null;
        if (btnText) {
            btnText.textContent = 'Creating Account...';
        }

        e.currentTarget.submit();
    };

    React.useEffect(() => {
        const container = document.querySelector('.signup-container') as HTMLElement | null;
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
        const inputs = document.querySelectorAll('.form-input');
        const handleFocus = function(this: Element) {
            (this.parentElement as HTMLElement).style.transform = 'translateY(-2px)';
        };
        const handleBlur = function(this: Element) {
            (this.parentElement as HTMLElement).style.transform = 'translateY(0)';
        };
        inputs.forEach(input => {
            input.addEventListener('focus', handleFocus);
            input.addEventListener('blur', handleBlur);
        });

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            inputs.forEach(input => {
                input.removeEventListener('focus', handleFocus);
                input.removeEventListener('blur', handleBlur);
            });
        };
    }, []);

    return (
        <div>
             <div className="success-message" id="successMessage">
                🎉 Account created successfully! Welcome to RateMyCourse!
            </div>
            <form action={signup} onSubmit={onSubmit} className="signup-form" id="signupForm">
                <div className="form-row">
                    <div ref={firstNameFormHtml} className="form-group">
                        <label className="form-label" htmlFor="firstName">First Name</label>
                        <input type="text" className="form-input" id="firstName" name="firstName" placeholder="Enter your first name" required onChange={(e) => validateFirstName(e.target.value)} />
                        <svg className="input-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                            <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
                        </svg>
                        <div ref={firstNameErrorHtml} className="error-message" id="firstNameError"></div>
                    </div>
                    <div ref={lastNameFormHtml} className="form-group">
                        <label className="form-label" htmlFor="lastName">Last Name</label>
                        <input type="text" className="form-input" id="lastName" name="lastName" placeholder="Enter your last name" required onChange={(e) =>  validateLastName(e.target.value)} />
                        <svg className="input-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                            <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                            <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
                        </svg>
                        <div ref={lastNameErrorHtml} className="error-message" id="lastNameError"></div>
                    </div>
                </div>
                 <div ref={userNameFormHtml} className="form-group">
                    <label className="form-label" htmlFor="username">Username</label>
                    <input type="text" className="form-input" id="username" name="username" placeholder="Choose a unique username" required onChange={(e) => debouncedValidate(e.target.value)}/>
                    <svg className="input-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H1s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C9.516 10.68 8.289 10 6 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z"/>
                    </svg>
                    <div ref={userNameStatusHtml} className="username-status" id="usernameStatus"></div>
                    <div ref={userNameErrorHtml} className="error-message" id="usernameError"></div>
                </div>
                 <div ref={emailFormHtml} className="form-group">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input type="email" className="form-input" id="email" name="email" placeholder="Enter your email address" required onChange={(e) => validateEmail(e.target.value)} />
                    <svg className="input-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M2 2A2 2 0 0 0 0 4v.5L8 8l8-3.5V4a2 2 0 0 0-2-2H2zm0 1h12a1 1 0 0 1 1 1v.217l-8 3.2-8-3.2V4a1 1 0 0 1 1-1z"/>
                        <path d="M0 4.5v7A2 2 0 0 0 2 13.5h12a2 2 0 0 0 2-2v-7L8 8.5 0 4.5z"/>
                    </svg>
                    <div ref={emailErrorHtml} className="error-message" id="emailError"></div>
                </div>
                <div ref={passwordFormHtml} className="form-group">
                    <label className="form-label" htmlFor="password">Password</label>
                    <input type="password" className="form-input" id="password" name="password" placeholder="Create a strong password" required onChange={(e) => validatePassword(e.target.value)} />
                    <svg className="input-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                    </svg>
                    <div className="password-strength" id="passwordStrength">
                        <div ref={passwordStrengthHtml} className="strength-bar" id="strengthBar"></div>
                    </div>
                    <div ref={passwordStrengthTextHtml} className="strength-text" id="strengthText"></div>
                    <div ref={passwordErrorHtml} className="error-message" id="passwordError"></div>
                </div>
                <div ref={confirmPasswordFormHtml} className="form-group">
                    <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
                    <input type="password" className="form-input" id="confirmPassword" name="confirmPassword" placeholder="Confirm your password" required onChange={(e) => validateConfirmPassword(e.target.value)} />
                    <svg className="input-icon" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                    </svg>
                    <div ref={confirmPasswordErrorHtml} className="error-message" id="confirmPasswordError"></div>
                </div>
                <div className="form-group">
                    <label className="form-label">Select Your University</label>
                    <div className="university-selection">
                        <label className="university-option">
                            <input type="radio" className="university-radio" name="university" value="1" required />
                            <div className="university-card">
                                <div className="university-logo mit-logo">MIT</div>
                                <div className="university-name">MIT</div>
                            </div>
                        </label>
                        <label className="university-option">
                            <input type="radio" className="university-radio" name="university" value="2" required />
                            <div className="university-card">
                                <div className="university-logo rutgers-logo">RU</div>
                                <div className="university-name">Rutgers University</div>
                            </div>
                        </label>
                    </div>
                    <div className="error-message" id="universityError"></div>
                </div>
                <div className="terms-section">
                    <input type="checkbox" className="terms-checkbox" id="termsAccepted" name="termsAccepted" required />
                    <label className="terms-text" htmlFor="termsAccepted">
                        I agree to the <a href="#" className="terms-link">Terms of Service</a> and
                        <a href="#" className="terms-link">Privacy Policy</a>. I understand that my reviews will be anonymous
                        and I commit to providing honest, constructive feedback about courses.
                    </label>
                    <div className="error-message" id="termsError"></div>
                </div>
                <button ref={SignUpButtonHtml} type="submit" className="signup-btn" id="signupBtn">
                    <span className="loading-spinner" id="loadingSpinner"></span>
                    <span id="btnText">Create Account</span>
                </button>
            </form>
        </div>
    );
}

export default SignUpContainer;
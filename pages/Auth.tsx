
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight, CheckCircle2, Building, Key } from 'lucide-react';

export const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const success = await login(email, password);
        setIsLoading(false);
        if (success) {
            navigate('/');
        } else {
            alert('Login failed. Please check your credentials.');
        }
    };

    const handleSSO = (provider: string) => {
        alert(`Initiating ${provider} SSO handshake... (Mock)`);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center text-white text-xl font-bold">S</div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">Sign in to Synergy Agents</h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-6 shadow sm:rounded-lg sm:px-10 border border-slate-200">
                    {/* SSO Options */}
                    <div className="space-y-3 mb-6">
                        <button 
                            onClick={() => handleSSO('Google')}
                            className="w-full flex justify-center items-center gap-2 px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50"
                        >
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                            Continue with Google
                        </button>
                        <button 
                            onClick={() => handleSSO('Microsoft')}
                            className="w-full flex justify-center items-center gap-2 px-4 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50"
                        >
                            <img src="https://www.svgrepo.com/show/452062/microsoft.svg" className="w-5 h-5" alt="Microsoft" />
                            Continue with Microsoft
                        </button>
                    </div>

                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-slate-500">Or sign in with email</span>
                        </div>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email address</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400" />
                                </div>
                                <input 
                                    id="email" 
                                    name="email" 
                                    type="email" 
                                    required 
                                    className="focus:ring-green-600 focus:border-green-600 block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2 border"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </div>
                                <input 
                                    id="password" 
                                    name="password" 
                                    type="password" 
                                    required 
                                    className="focus:ring-green-600 focus:border-green-600 block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2 border"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-green-700 focus:ring-green-600 border-slate-300 rounded" />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">Remember me</label>
                            </div>

                            <div className="text-sm">
                                <a href="#/forgot-password" className="font-medium text-green-700 hover:text-green-600">Forgot your password?</a>
                            </div>
                        </div>

                        <div>
                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 disabled:opacity-50"
                            >
                                {isLoading ? 'Signing in...' : 'Sign in'}
                            </button>
                        </div>
                    </form>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-300"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-slate-500">Demo Accounts</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3">
                            <button 
                                onClick={() => { setEmail('admin@synergy.com'); setPassword('password'); }}
                                className="w-full inline-flex justify-center py-2 px-4 border border-slate-300 rounded-md shadow-sm bg-white text-sm font-medium text-slate-500 hover:bg-slate-50"
                            >
                                Admin
                            </button>
                            <button 
                                onClick={() => { setEmail('bruce@wayne.com'); setPassword('password'); }}
                                className="w-full inline-flex justify-center py-2 px-4 border border-slate-300 rounded-md shadow-sm bg-white text-sm font-medium text-slate-500 hover:bg-slate-50"
                            >
                                New Client
                            </button>
                        </div>
                    </div>
                </div>
                
                <div className="mt-6 text-center">
                    <button onClick={() => alert('SSO via Okta available on Enterprise plans.')} className="text-sm text-slate-500 flex items-center justify-center gap-2 w-full hover:text-slate-700">
                        <Key size={14} /> Enterprise SSO Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export const Signup = () => {
    const navigate = useNavigate();
    const { signup } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        company_name: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const success = await signup(formData);
        setIsLoading(false);
        if (success) {
            navigate('/');
        } else {
            alert('Signup failed. Please try again.');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center">
                    <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center text-white text-xl font-bold">S</div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">Create your account</h2>
                <p className="mt-2 text-center text-sm text-slate-600">
                    Already have an account? <a href="#/login" className="font-medium text-green-700 hover:text-green-600">Sign in</a>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-6 shadow sm:rounded-lg sm:px-10 border border-slate-200">
                    <form className="space-y-6" onSubmit={handleSignup}>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700">First Name</label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <input 
                                        name="first_name" 
                                        type="text" 
                                        required 
                                        className="focus:ring-green-600 focus:border-green-600 block w-full sm:text-sm border-slate-300 rounded-md py-2 px-3 border" 
                                        value={formData.first_name}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Last Name</label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <input 
                                        name="last_name" 
                                        type="text" 
                                        required 
                                        className="focus:ring-green-600 focus:border-green-600 block w-full sm:text-sm border-slate-300 rounded-md py-2 px-3 border" 
                                        value={formData.last_name}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700">Company Name</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Building className="h-5 w-5 text-slate-400" />
                                </div>
                                <input 
                                    name="company_name" 
                                    type="text" 
                                    required 
                                    className="focus:ring-green-600 focus:border-green-600 block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2 border" 
                                    value={formData.company_name}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700">Email address</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400" />
                                </div>
                                <input 
                                    name="email" 
                                    type="email" 
                                    required 
                                    className="focus:ring-green-600 focus:border-green-600 block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2 border" 
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700">Password</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </div>
                                <input 
                                    name="password" 
                                    type="password" 
                                    required 
                                    className="focus:ring-green-600 focus:border-green-600 block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2 border" 
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>
                            <p className="mt-1 text-xs text-slate-500">Min 8 chars, 1 letter, 1 digit.</p>
                        </div>

                        <div>
                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-700 hover:bg-green-800 disabled:opacity-50"
                            >
                                {isLoading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export const ForgotPassword = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                 <div className="flex justify-center">
                    <div className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center text-white text-xl font-bold">S</div>
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">Reset Password</h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-6 shadow sm:rounded-lg sm:px-10 border border-slate-200">
                    {!submitted ? (
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <p className="text-sm text-slate-600 text-center">
                                Enter your email address and we'll send you a link to reset your password.
                            </p>
                            <div>
                                <label className="block text-sm font-medium text-slate-700">Email address</label>
                                <div className="mt-1 relative rounded-md shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input type="email" required className="focus:ring-green-600 focus:border-green-600 block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2 border" />
                                </div>
                            </div>
                            <div>
                                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-700 hover:bg-green-800">
                                    Send Reset Link
                                </button>
                            </div>
                            <div className="text-center">
                                <a href="#/login" className="font-medium text-green-700 hover:text-green-600 text-sm">Back to Sign in</a>
                            </div>
                        </form>
                    ) : (
                        <div className="text-center">
                            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                                <CheckCircle2 className="h-6 w-6 text-green-600" />
                            </div>
                            <h3 className="text-lg font-medium text-slate-900">Check your email</h3>
                            <p className="mt-2 text-sm text-slate-500">
                                We have sent a password reset link to your email address.
                            </p>
                            <div className="mt-6">
                                <a href="#/login" className="font-medium text-green-700 hover:text-green-600 text-sm">
                                    Return to Sign in
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Email, PrimaryButton, ThemeToggle, validateForm, api } from '@organizasyon/base-utilities-react';
import fleetLogoWithText from '@/assets/images/logos/fleet-with-text-logo.jpg';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const validateForgotPasswordForm = () => {
    const formData = { email };
    const requiredFields = { email: true };
    const emailFields = ['email'];
    
    const validationErrors = validateForm(formData, requiredFields, emailFields) as { [key: string]: string };
    setErrors(validationErrors);
    
    return Object.keys(validationErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors and success
    setErrors({});
    setSuccess(false);
    
    // Validate form
    const isValid = validateForgotPasswordForm();
    
    if (!isValid) {
      return; // Stop submission if validation fails
    }
    
    setLoading(true);
    
    try {
      const response = await api.post(`${import.meta.env.VITE_APP_API_USER_URL}/forgot-password`, { email });

      const data = response.data;

      if (response.status === 200) {
        setSuccess(true);
        setEmail(''); // Clear form
      } else {
        setErrors({ general: data.message || 'Failed to send reset email' });
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      setErrors({ general: error instanceof Error ? error.message : 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-blue-50 via-blue-200 to-purple-50 dark:from-gray-900 dark:via-gray-300 dark:to-gray-600">
      <div className="relative z-10 w-full max-w-md p-8">
        <div className="bg-gray-200 dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <img
              src={fleetLogoWithText}
              alt="Fleet Logo"
              className="h-8 w-72"
            />
            <ThemeToggle />
          </div>
          
          {success ? (
            <div className="text-center">
              <div className="mb-4 text-green-600 text-sm">
                ✅ Password reset email sent successfully!
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Please check your email and follow the instructions to reset your password.
              </p>
              <PrimaryButton onClick={() => navigate('/')}>
                Back to Login
              </PrimaryButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Forgot Password</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Enter your email address and we'll send you a link to reset your password.
                </p>
              </div>
              
              <Email
                label="Email"
                value={email}
                onChange={(value) => {
                  setEmail(value);
                  // Clear error when user starts typing
                  if (errors.email) {
                    setErrors(prev => ({ ...prev, email: '' }));
                  }
                }}
                placeholder="Enter your email"
                required
                error={errors.email}
                useNativeValidation={false}
              />
              
              {/* General Error Message */}
              {errors.general && (
                <div className="text-red-500 text-sm mt-2">
                  {errors.general}
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <PrimaryButton type="submit" loading={loading}>
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </PrimaryButton>
                
                <Link 
                  to="/" 
                  className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition duration-150 ease-in-out"
                >
                  Back to Login
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
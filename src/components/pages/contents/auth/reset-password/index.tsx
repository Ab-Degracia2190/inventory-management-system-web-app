import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Password, PrimaryButton, validateForm, api } from '@organizasyon/base-utilities-react';
import fleetLogoWithText from '@/assets/images/logos/fleet-with-text-logo.jpg';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [success, setSuccess] = useState(false);
  const [tokenValid, setTokenValid] = useState<boolean | null>(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setErrors({ general: 'Invalid reset link. Please request a new password reset.' });
      setTokenValid(false);
      return;
    }

    // Validate token
    validateResetToken(token);
  }, [token]);

  const validateResetToken = async (resetToken: string) => {
    try {
      const response = await api.post(`${import.meta.env.VITE_APP_API_USER_URL}/validate-reset-token`, { token: resetToken });

      if (response.status === 200) {
        setTokenValid(true);
      } else {
        setTokenValid(false);
        setErrors({ general: 'Invalid or expired reset link. Please request a new password reset.' });
      }
    } catch (error) {
      console.error('Token validation error:', error);
      setTokenValid(false);
      setErrors({ general: error instanceof Error ? error.message : 'Failed to validate reset link. Please try again.' });
    }
  };

  const validateResetPasswordForm = () => {
    const formData = { password, confirmPassword };
    const requiredFields = { password: true, confirmPassword: true };
    const passwordFields = ['password', 'confirmPassword'];

    const validationErrors = validateForm(formData, requiredFields, passwordFields) as { [key: string]: string };

    // Additional validation for password confirmation
    if (password !== confirmPassword) {
      validationErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous errors and success
    setErrors({});
    setSuccess(false);

    // Validate form
    const isValid = validateResetPasswordForm();

    if (!isValid) {
      return; // Stop submission if validation fails
    }

    if (!token) {
      setErrors({ general: 'Invalid reset token' });
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(`${import.meta.env.VITE_APP_API_USER_URL}/reset-password`, {
          token,
          new_password: password,
        });

      const data = response.data;

      if (response.status === 200) {
        setSuccess(true);
      } else {
        setErrors({ general: data.message || 'Failed to reset password' });
      }
    } catch (error) {
      console.error('Reset password error:', error);
      setErrors({ general: error instanceof Error ? error.message : 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (tokenValid === false) {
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
            </div>

            <div className="text-center">
              <div className="mb-4 text-red-600 text-sm">
                ❌ Invalid or expired reset link
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                The password reset link is invalid or has expired. Please request a new password reset.
              </p>
              <PrimaryButton onClick={() => navigate('/forgot-password')}>
                Request New Reset Link
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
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
            </div>

            <div className="text-center">
              <div className="mb-4 text-green-600 text-sm">
                ✅ Password reset successfully!
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Your password has been changed. You will receive a confirmation email shortly.
              </p>
              <PrimaryButton onClick={() => navigate('/')}>
                Back to Login
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tokenValid === null) {
    return (
      <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-blue-50 via-blue-200 to-purple-50 dark:from-gray-900 dark:via-gray-300 dark:to-gray-600">
        <div className="relative z-10 w-full max-w-md p-8">
          <div className="bg-gray-200 dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            </div>
            <p className="text-center text-gray-600 dark:text-gray-400 text-sm mt-4">
              Validating reset link...
            </p>
          </div>
        </div>
      </div>
    );
  }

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
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Reset Password</h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Enter your new password below.
              </p>
            </div>

            <Password
              label="New Password"
              value={password}
              onChange={(value) => {
                setPassword(value);
                // Clear error when user starts typing
                if (errors.password) {
                  setErrors(prev => ({ ...prev, password: '' }));
                }
              }}
              placeholder="Enter your new password"
              required
              error={errors.password}
            />

            <Password
              label="Confirm New Password"
              value={confirmPassword}
              onChange={(value) => {
                setConfirmPassword(value);
                // Clear error when user starts typing
                if (errors.confirmPassword) {
                  setErrors(prev => ({ ...prev, confirmPassword: '' }));
                }
              }}
              placeholder="Confirm your new password"
              required
              error={errors.confirmPassword}
            />

            {/* General Error Message */}
            {errors.general && (
              <div className="text-red-500 text-sm mt-2">
                {errors.general}
              </div>
            )}

            <div className="flex items-center justify-between">
              <PrimaryButton type="submit" loading={loading}>
                {loading ? 'Resetting Password...' : 'Reset Password'}
              </PrimaryButton>

              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition duration-150 ease-in-out"
              >
                Back to Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
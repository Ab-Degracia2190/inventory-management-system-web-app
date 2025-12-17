import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Password, PrimaryButton, validateForm, api } from '@organizasyon/base-utilities-react';

const ChangePassword = () => {
  const [current_password, setCurrent_password] = useState('');
  const [new_password, setNew_password] = useState('');
  const [confirm_password, setConfirm_password] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/');
    }
  }, [navigate]);

  const validateChangePasswordForm = () => {
    const formData = { current_password, new_password, confirm_password };
    const requiredFields = { current_password: true, new_password: true, confirm_password: true };
    
    // Remove the passwordFields parameter
    const validationErrors = validateForm(formData, requiredFields) as { [key: string]: string };

    // Additional validation for password confirmation
    if (new_password !== confirm_password) {
      validationErrors.confirm_password = 'Passwords do not match';
    }

    // Check if new password is different from current
    if (new_password === current_password) {
      validationErrors.new_password = 'New Password must be different from current password';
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
    const isValid = validateChangePasswordForm();

    if (!isValid) {
      return; // Stop submission if validation fails
    }

    setLoading(true);

    try {
      const response = await api.post(`${import.meta.env.VITE_APP_API_USER_URL}/change-password`, {
          current_password: current_password,
          new_password: new_password,
        });

      const data = response.data;

      if (response.status === 200) {
        setSuccess(true);
        setCurrent_password('');
        setNew_password('');
        setConfirm_password('');
      } else {
        setErrors({ general: data.message || 'Failed to change password' });
      }
    } catch (error) {
      console.error('Change password error:', error);
      setErrors({ general: error instanceof Error ? error.message : 'Network error. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center">
        <div className="mb-4 text-green-600 text-sm">
          ✅ Password changed successfully! You will receive a confirmation email shortly.
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
          Your password has been updated. For security reasons, we recommend using a strong password.
        </p>
        <PrimaryButton onClick={() => setSuccess(false)}>
          Change Password Again
        </PrimaryButton>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h3 className="text-sm md:text-lg font-semibold text-gray-900 dark:text-white mb-2">Change Password</h3>
        <p className="text-gray-600 dark:text-gray-400 text-xs">
          Update your password to keep your account secure.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Password
          label="Current Password"
          value={current_password}
          onChange={(value) => {
            setCurrent_password(value);
            // Clear error when user starts typing
            if (errors.current_password) {
              setErrors(prev => ({ ...prev, current_password: '' }));
            }
          }}
          placeholder="Enter your current password"
          required
          error={errors.current_password}
        />

        <Password
          label="New Password"
          value={new_password}
          onChange={(value) => {
            setNew_password(value);
            // Clear error when user starts typing
            if (errors.new_password) {
              setErrors(prev => ({ ...prev, new_password: '' }));
            }
          }}
          placeholder="Enter your new password"
          required
          error={errors.new_password}
        />

        <Password
          label="Confirm New Password"
          value={confirm_password}
          onChange={(value) => {
            setConfirm_password(value);
            // Clear error when user starts typing
            if (errors.confirm_password) {
              setErrors(prev => ({ ...prev, confirm_password: '' }));
            }
          }}
          placeholder="Confirm your new password"
          required
          error={errors.confirm_password}
        />

        {/* General Error Message */}
        {errors.general && (
          <div className="text-red-500 text-sm mt-2">
            {errors.general}
          </div>
        )}

        <div className="flex justify-end">
          <PrimaryButton type="submit" loading={loading}>
            {loading ? 'Changing Password...' : 'Change Password'}
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;
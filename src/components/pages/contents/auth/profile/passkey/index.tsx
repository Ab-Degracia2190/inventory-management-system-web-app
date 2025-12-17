import { useState, useEffect } from 'react';
import { Plus, Trash2, Smartphone, Monitor, Shield } from 'lucide-react';
import { PrimaryButton, PrimaryLoader, api, WarningModal, SuccessModal, ErrorModal, dateConverter } from '@organizasyon/base-utilities-react';
import { startRegistration } from '@simplewebauthn/browser';
import { detectDeviceCapabilities, getAuthenticatorSelection, type DeviceCapabilities } from '@/utils/passkey';

interface Passkey {
  _id: string;
  name: string;
  device_id: string;
  created_at: number;
  last_used_at: number | null;
  is_active: boolean;
}

const Passkey = () => {
  const [passkeys, setPasskeys] = useState<Passkey[]>([]);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [deviceCapabilities, setDeviceCapabilities] = useState<DeviceCapabilities | null>(null);
  
  // Modal states
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [passkeyToDelete, setPasskeyToDelete] = useState<string | null>(null);
  
  // Modal content states
  const [successModalContent, setSuccessModalContent] = useState({ title: '', message: '' });
  const [errorModalContent, setErrorModalContent] = useState({ title: '', message: '' });

  useEffect(() => {
    fetchPasskeys();
    detectDeviceCapabilities().then(setDeviceCapabilities);
  }, []);

  const fetchPasskeys = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');

      if (!user.id) {
        setErrorModalContent({
          title: 'Authentication Required',
          message: 'Please log in to view your passkeys.'
        });
        setShowErrorModal(true);
        return;
      }

      const response = await api.get(`${import.meta.env.VITE_APP_API_USER_URL}/passkeys/${user.id}`);

      if (response.status === 200) {
        setPasskeys(response.data.passkeys || []);
      } else {
        setErrorModalContent({
          title: 'Failed to Load Passkeys',
          message: 'Unable to retrieve your passkeys. Please try again later.'
        });
        setShowErrorModal(true);
      }
    } catch (error) {
      console.error('Fetch passkeys error:', error);
      setErrorModalContent({
        title: 'Network Error',
        message: error instanceof Error ? error.message : 'Network error. Please try again.'
      });
      setShowErrorModal(true);
    } finally {
      setLoading(false);
    }
  };

  const registerPasskey = async () => {
    setRegistering(true);

    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');

      if (!user.id) {
        setErrorModalContent({
          title: 'Authentication Required',
          message: 'Please log in to register a passkey.'
        });
        setShowErrorModal(true);
        return;
      }

      // Start WebAuthn registration challenge
      const challengeResponse = await api.post(`${import.meta.env.VITE_APP_API_USER_URL}/passkey/register`, {
          user_id: user.id,
          email: user.email,
        });

      if (challengeResponse.status !== 200) {
        throw new Error('Failed to start registration');
      }

      const challengeData = challengeResponse.data;

      // Use @simplewebauthn/browser for registration
      const credential = await startRegistration({
        optionsJSON: {
          challenge: challengeData.challenge,
          rp: {
            name: 'Inventory Management System',
            id: window.location.hostname,
          },
          user: {
            id: user.id,
            name: user.email,
            displayName: `${user.first_name} ${user.last_name}`,
          },
          pubKeyCredParams: [
            { alg: -7, type: 'public-key' }, // ES256
            { alg: -257, type: 'public-key' }, // RS256
          ],
          authenticatorSelection: deviceCapabilities ? getAuthenticatorSelection(deviceCapabilities) : {
            authenticatorAttachment: 'cross-platform',
            userVerification: 'preferred',
          },
          timeout: 60000,
        },
      });

      // Complete registration
      const response = await api.post(`${import.meta.env.VITE_APP_API_USER_URL}/passkey/complete-registration`, {
          user_id: user.id,
          credential_id: credential.id,
          public_key: credential.response.publicKey || '',
          device_id: challengeData.device_id,
          name: challengeData.device_name,
        });

      if (response.status === 200) {
        setSuccessModalContent({
          title: 'Passkey Registered',
          message: 'Your passkey has been successfully registered! You can now use it for passwordless login.'
        });
        setShowSuccessModal(true);

        // Save to cookies
        document.cookie = `email=${user.email}; path=/; max-age=31536000`; // 1 year
        document.cookie = `device_id=${challengeData.device_id}; path=/; max-age=31536000`; // 1 year

        // Refresh passkeys list
        await fetchPasskeys();
      } else {
        setErrorModalContent({
          title: 'Registration Failed',
          message: response.data.message || 'Failed to register passkey. Please try again.'
        });
        setShowErrorModal(true);
      }
    } catch (error) {
      console.error('Register passkey error:', error);
      setErrorModalContent({
        title: 'Registration Failed',
        message: error instanceof Error ? error.message : 'Failed to register passkey. Please try again.'
      });
      setShowErrorModal(true);
    } finally {
      setRegistering(false);
    }
  };

  const deletePasskey = async (passkeyId: string) => {
    setPasskeyToDelete(passkeyId);
    setShowWarningModal(true);
  };

  const confirmDeletePasskey = async () => {
    if (!passkeyToDelete) return;

    try {
      const response = await api.delete(`${import.meta.env.VITE_APP_API_USER_URL}/passkey/${passkeyToDelete}`);

      if (response.status === 200) {
        // Delete cookies by setting them to expire in the past
        document.cookie = 'email=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        document.cookie = 'device_id=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        
        setShowWarningModal(false);
        setPasskeyToDelete(null);
        setSuccessModalContent({
          title: 'Passkey Deleted',
          message: 'Your passkey has been successfully deleted. You can register new passkeys anytime from this page.'
        });
        setShowSuccessModal(true);
        await fetchPasskeys();
      } else {
        setShowWarningModal(false);
        setPasskeyToDelete(null);
        setErrorModalContent({
          title: 'Deletion Failed',
          message: 'Failed to delete the passkey. Please try again later or contact support if the problem persists.'
        });
        setShowErrorModal(true);
      }
    } catch (error) {
      console.error('Delete passkey error:', error);
      setShowWarningModal(false);
      setPasskeyToDelete(null);
      setErrorModalContent({
        title: 'Deletion Failed',
        message: 'An error occurred while deleting the passkey. Please try again.'
      });
      setShowErrorModal(true);
    }
  };

  const closeAllModals = () => {
    setShowWarningModal(false);
    setShowSuccessModal(false);
    setShowErrorModal(false);
    setPasskeyToDelete(null);
  };

  const getDeviceIcon = (deviceId: string) => {
    // Simple heuristic to determine device type
    if (deviceId.includes('mobile') || deviceId.includes('phone')) {
      return <Smartphone className="w-4 h-4" />;
    }
    return <Monitor className="w-4 h-4" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <PrimaryLoader />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm md:text-lg font-semibold text-gray-900 dark:text-white mb-2">Passkeys</h3>
        </div>
        <div className="w-32">
          <PrimaryButton
            onClick={registerPasskey}
            loading={registering}
            disabled={registering}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white"
          >
            {!registering && <Plus className="w-4 h-4" />}
            {!registering && 'Add'}
          </PrimaryButton>
        </div>
      </div>

      <div className="space-y-4">
        {passkeys.length === 0 ? (
          <div className="text-center py-8">
            <Shield className="size-8 md:size-12 text-gray-400 mx-auto mb-4" />
            <p className="text-sm md:text-lg text-gray-500 dark:text-gray-400">No passkeys registered yet.</p>
            <p className="text-xs md:text-sm text-gray-400 dark:text-gray-500 mt-2">
              Register a passkey to enable passwordless login.
            </p>
          </div>
        ) : (
          passkeys.map((passkey) => (
            <div
              key={passkey._id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getDeviceIcon(passkey.device_id)}
                  <div>
                    <p className="text-xs font-medium text-gray-900 dark:text-white">{passkey.name}</p>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400">
                      Created {dateConverter(passkey.created_at)}
                      {passkey.last_used_at && (
                        <span> • Last used {dateConverter(passkey.last_used_at)}</span>
                      )}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => deletePasskey(passkey._id)}
                  className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 p-1"
                  title="Delete passkey"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <div>
          <h4 className="font-medium text-sm text-blue-900">About Passkeys</h4>
          <p className="text-[10px] text-blue-800 mt-1">
            Passkeys allow you to sign in without passwords using biometric authentication or device security keys.
            They provide enhanced security and convenience for accessing your account.
          </p>
        </div>
      </div>

      {/* Warning Modal */}
      <WarningModal
        isOpen={showWarningModal}
        onClose={closeAllModals}
        title="Delete Passkey"
        message="Are you sure you want to delete this passkey? This action cannot be undone. You will need to register a new passkey to use this device for future logins."
        onConfirm={confirmDeletePasskey}
      />

      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={closeAllModals}
        title={successModalContent.title}
        message={successModalContent.message}
        onConfirm={closeAllModals}
      />

      {/* Error Modal */}
      <ErrorModal
        isOpen={showErrorModal}
        onClose={closeAllModals}
        title={errorModalContent.title}
        message={errorModalContent.message}
        onConfirm={closeAllModals}
      />
    </div>
  );
};

export default Passkey;
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Email,
  Password,
  PrimaryButton,
  ThemeToggle,
  validateForm,
  api,
  resetTokens,
  InfoModal,
} from "@organizasyon/base-utilities-react";
import { startAuthentication } from "@simplewebauthn/browser";
import {
  detectDeviceCapabilities,
  getAuthenticationMethodText,
  type DeviceCapabilities,
} from "@/utils/passkey";
import fleetLogoWithText from "@/assets/images/logos/fleet-with-text-logo.jpg";

// Get the environment variable value, ensuring it's treated as a boolean
const ENABLE_PASSKEY_LOGIN =
  import.meta.env.VITE_APP_ENABLE_PASSKEY_LOGIN === "true";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [deviceCapabilities, setDeviceCapabilities] =
    useState<DeviceCapabilities | null>(null);
  
  // Modal state for passkey info
  const [showInfoModal, setShowInfoModal] = useState(false);

  // Check if user is already logged in and detect device capabilities
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      navigate("/dashboard");
      return;
    }

    // Detect device capabilities for passkey
    detectDeviceCapabilities().then(setDeviceCapabilities);
  }, [navigate]);

  const validateLoginForm = () => {
    const formData = { email, password };
    const requiredFields = { email: true, password: true };
    const emailFields = ["email"];

    const validationErrors = validateForm(
      formData,
      requiredFields,
      emailFields
    ) as { [key: string]: string };
    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous errors
    setErrors({});

    // Validate form
    const isValid = validateLoginForm();

    if (!isValid) {
      return; // Stop submission if validation fails
    }

    setLoading(true);

    try {
      const response = await api.post(
        `${import.meta.env.VITE_APP_API_USER_URL}/login`,
        { email, password }
      );

      const data = response.data;

      if (response.status === 200) {
        // Store token and user data
        resetTokens(data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        // Redirect to dashboard
        navigate("/dashboard");
      } else {
        // Handle error response
        setErrors({ general: data.message || "Login failed" });
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrors({
        general:
          error instanceof Error
            ? error.message
            : "Network error. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  // --- Passkey Login Handler ---
  const handlePasskeyLogin = async (e: React.MouseEvent) => {
    e.preventDefault();

    // Get email and device_id from cookies
    const email = getCookie("email");
    const deviceId = getCookie("device_id");

    if (!email || !deviceId) {
      setShowInfoModal(true);
      return;
    }

    setLoading(true);

    try {
      // Start authentication challenge
      const challengeResponse = await api.post(
        `${import.meta.env.VITE_APP_API_USER_URL}/passkey/authenticate`,
        { email, device_id: deviceId }
      );

      if (challengeResponse.status !== 200) {
        setErrors({
          general:
            challengeResponse.data.message || "Failed to start authentication",
        });
        return;
      }

      const challengeData = challengeResponse.data;

      // Use @simplewebauthn/browser for authentication
      const credential = await startAuthentication({
        optionsJSON: {
          challenge: challengeData.challenge,
          allowCredentials: challengeData.allowCredentials || [],
          userVerification: "preferred",
          timeout: 60000,
        },
      });

      // Complete authentication
      const verifyResponse = await api.post(
        `${import.meta.env.VITE_APP_API_USER_URL}/passkey/verify`,
        {
          email,
          device_id: deviceId,
          credential_id: credential.id,
          authenticator_data: credential.response.authenticatorData,
          client_data_json: credential.response.clientDataJSON,
          signature: credential.response.signature,
        }
      );

      const data = verifyResponse.data;

      if (verifyResponse.status === 200) {
        // Store token and user data
        resetTokens(data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        // Redirect to dashboard
        navigate("/dashboard");
      } else {
        setErrors({ general: data.message || "Passkey authentication failed" });
      }
    } catch (error) {
      console.error("Passkey login error:", error);
      
      // Check if it's a 404 or similar error indicating records don't exist
      if (error && typeof error === 'object' && 'response' in error) {
        const response = error.response as any;
        if (response?.status === 404 || response?.status === 400) {
          setShowInfoModal(true);
          return;
        }
      }
      
      setErrors({
        general:
          error instanceof Error
            ? error.message
            : "Passkey authentication failed",
      });
    } finally {
      setLoading(false);
    }
  };

  // Helper function to get cookies
  const getCookie = (name: string): string => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";")[0] || "";
    return "";
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-blue-50 via-blue-200 to-purple-50 dark:from-gray-900 dark:via-gray-300 dark:to-gray-600">
      <div className="relative z-10 w-full max-w-md p-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <img
              src={fleetLogoWithText}
              alt="Fleet Logo"
              className="h-8 w-72"
            />
            <ThemeToggle />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Email
              label="Email"
              value={email}
              onChange={(value) => {
                setEmail(value);
                // Clear error when user starts typing
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: "" }));
                }
              }}
              placeholder="Enter your email"
              required
              error={errors.email}
              useNativeValidation={false}
            />

            <Password
              label="Password"
              value={password}
              onChange={(value) => {
                setPassword(value);
                // Clear error when user starts typing
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: "" }));
                }
              }}
              placeholder="Enter your password"
              required
              error={errors.password}
            />

            {/* General Error Message */}
            {errors.general && (
              <div className="text-red-500 text-[10px]">{errors.general}</div>
            )}

            <div className="space-y-4">
              <PrimaryButton type="submit" loading={loading}>
                {loading ? "Logging in..." : "Login"}
              </PrimaryButton>

              {ENABLE_PASSKEY_LOGIN && (
                <>
                  <div className="flex items-center">
                    <div className="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
                    <span className="px-3 text-xs font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800">
                      OR
                    </span>
                    <div className="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
                  </div>

                  <button
                    type="button"
                    onClick={handlePasskeyLogin}
                    disabled={loading || !deviceCapabilities}
                    className="w-full text-sm text-indigo-600 hover:text-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-100 transition duration-150 ease-in-out disabled:opacity-50"
                  >
                    {loading
                      ? "Authenticating..."
                      : deviceCapabilities
                      ? getAuthenticationMethodText(deviceCapabilities)
                      : "Checking device capabilities..."}
                  </button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Info Modal for Passkey Issues */}
      <InfoModal
        isOpen={showInfoModal}
        onClose={() => setShowInfoModal(false)}
        title="Passkey Login Required"
        message="Passkey login requires email and device ID. Please register a passkey first by logging in with your email and password and navigate to your account profile."
        onConfirm={() => setShowInfoModal(false)}
      />
    </div>
  );
};

export default Login;
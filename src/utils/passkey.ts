export interface DeviceCapabilities {
  hasPlatformAuthenticator: boolean;
  hasCrossPlatformAuthenticator: boolean;
  hasUserVerification: boolean;
  supportedMethods: string[];
  recommendedMethod: 'platform' | 'cross-platform';
}

export const detectDeviceCapabilities = async (): Promise<DeviceCapabilities> => {
  const capabilities: DeviceCapabilities = {
    hasPlatformAuthenticator: false,
    hasCrossPlatformAuthenticator: false,
    hasUserVerification: false,
    supportedMethods: [],
    recommendedMethod: 'cross-platform'
  };

  try {
    // Check if WebAuthn is available
    if (!window.PublicKeyCredential) {
      return capabilities;
    }

    // Check for platform authenticator (Touch ID, Face ID, Windows Hello)
    try {
      const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      capabilities.hasPlatformAuthenticator = available;
      if (available) {
        capabilities.supportedMethods.push('Biometric (Face ID/Touch ID/Windows Hello)');
        capabilities.recommendedMethod = 'platform';
      }
    } catch (error) {
      console.log('Platform authenticator check failed:', error);
    }

    // Check for cross-platform authenticator (USB keys, etc.)
    capabilities.hasCrossPlatformAuthenticator = true; // Most browsers support this
    capabilities.supportedMethods.push('Security Key (USB/NFC/Bluetooth)');

    // Check user verification capability
    capabilities.hasUserVerification = true; // Most modern devices support this

    // Add PIN fallback
    capabilities.supportedMethods.push('PIN');

    // If no platform authenticator, prioritize cross-platform
    if (!capabilities.hasPlatformAuthenticator) {
      capabilities.recommendedMethod = 'cross-platform';
    }

  } catch (error) {
    console.error('Error detecting device capabilities:', error);
  }

  return capabilities;
};

export const getAuthenticatorSelection = (capabilities: DeviceCapabilities) => {
  return {
    authenticatorAttachment: (capabilities.hasPlatformAuthenticator ? 'platform' : 'cross-platform') as 'platform' | 'cross-platform',
    userVerification: 'preferred' as const,
    requireResidentKey: false,
  };
};

export const getAuthenticationMethodText = (capabilities: DeviceCapabilities): string => {
  if (capabilities.hasPlatformAuthenticator) {
    return 'Login via Passkey';
  }
  return 'Use Security Key or PIN';
};
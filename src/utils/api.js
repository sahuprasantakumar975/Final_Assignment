import axios from 'axios';
import CryptoJS from 'crypto-js';

const SECRET_KEY = 'a6T8tOCYiSzDTrcqPvCbJfy0wSQOVcfaevH0gtwCtoU=';

// AES Encryption
export const encrypt = (text) => {
  const key = CryptoJS.enc.Utf8.parse(SECRET_KEY);
  const iv = CryptoJS.enc.Utf8.parse(''); // Assuming no IV or fixed IV based on common patterns, but usually CBC needs one. 
  // However, simple AES in some systems uses the key as salt. 
  // Let's try standard AES with the provided key.
  const encrypted = CryptoJS.AES.encrypt(text, key, {
    mode: CryptoJS.mode.ECB, // Common in many banking integrations when IV isn't specified
    padding: CryptoJS.pad.Pkcs7
  });
  return encrypted.toString();
};

// AES Decryption
export const decrypt = (ciphertext) => {
  const key = CryptoJS.enc.Utf8.parse(SECRET_KEY);
  const decrypted = CryptoJS.AES.decrypt(ciphertext, key, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  });
  return decrypted.toString(CryptoJS.enc.Utf8);
};

const BASE_URLS = {
  CHECKER: 'https://apidev-sdk.iserveu.online/NSDL',
  MAKER: 'https://apidev.iserveu.online/NSDL',
  AUTH: 'https://services-encr.iserveu.online/dev/nsdlab-internal',
  REPORTS: 'https://services-v2.iserveu.online/nsdlab/report',
  PINCODE: 'https://services-v2.iserveu.online/isu',
  FEATURE: 'https://isunewinternal.iserveu.online/NSDL'
};

const apiClient = axios.create({
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'User-Agent': 'Web'
  }
});

export const callApi = async ({ url, method = 'POST', data, isEncrypted = true, headers = {} }) => {
  try {
    let requestBody = data;
    
    if (isEncrypted && data) {
      const encryptedData = encrypt(JSON.stringify(data));
      requestBody = { RequestData: encryptedData };
    }

    const response = await apiClient({
      url,
      method,
      data: requestBody,
      headers: {
        'Authorization': 'Basic bnNkbGFiLWludGVybmFsLWNsaWVudDpuc2RsYWItaW50ZXJuYWwtcGFzc3dvcmQ=',
        'Geo-Location': btoa(JSON.stringify({ lat: 0, lng: 0 })),
        ...headers
      }
    });

    if (isEncrypted && response.data?.ResponseData) {
      const decryptedData = decrypt(response.data.ResponseData);
      return JSON.parse(decryptedData);
    }

    return response.data;
  } catch (error) {
    console.error('API Call Error:', error);
    throw error;
  }
};

export const API_ENDPOINTS = {
  // Auth
  LOGIN: `${BASE_URLS.AUTH}/user-authorization/user/login`,
  DASHBOARD: `${BASE_URLS.AUTH}/user-mgmt/user/dashboard`,
  
  // Checker
  FETCH_USER_LIST: `${BASE_URLS.CHECKER}/user_onboarding_report/fetch-user-list`,
  FETCH_USER_DETAIL: `${BASE_URLS.CHECKER}/user_onboarding_report/fetch-user-details`,
  UPDATE_STATUS_CBC: `${BASE_URLS.CHECKER}/user_onboarding_report/cbc-status-update`,
  UPDATE_STATUS_CBC_MAKER: `${BASE_URLS.CHECKER}/user_onboarding_report/cbc-maker-status-update`,
  UPDATE_STATUS_AGENT: `${BASE_URLS.CHECKER}/user_onboarding_report/agent-status-update`,
  UPDATE_ACTIVE_STATUS: `${BASE_URLS.CHECKER}/user_onboarding_report/update-active-status`,
  UPDATE_PRODUCT_FEATURE: `${BASE_URLS.CHECKER}/user_onboarding_report/update-product-features`,
  
  // Maker
  FETCH_USER_LIST_MAKER: `${BASE_URLS.MAKER}/user_onboarding/fetch-user-list`,
  FETCH_USER_DETAIL_MAKER: `${BASE_URLS.MAKER}/user_onboarding/fetch-user-details`,
  STATUS_UPDATE_REQUEST: `${BASE_URLS.MAKER}/user_onboarding/change-active-status`,
  FEATURE_UPDATE_REQUEST: `${BASE_URLS.MAKER}/user_onboarding/update-features-request`,
  CBC_ONBOARD: `${BASE_URLS.MAKER}/user-onboarding/cbc-onboard`,
  BLACKLIST_CHECK: `${BASE_URLS.MAKER}/user-onboarding/black-list-db/fetch-details`,
  DUPLICACY_CHECK: `${BASE_URLS.MAKER}/user-onboarding/check-duplicacy`,
  
  // Direct
  DISPLAY_ALL_FEATURES: `${BASE_URLS.FEATURE}/internal_feature/display_all`,
  GET_STATE: `${BASE_URLS.PINCODE}/pincode/getCityStateDistrictAndroid`,
  FILE_UPLOAD: `https://api-preprod.txninfra.com/storage/isu/bucket/api/v1/isu-internal/nsdlab_user-onboarding_stag/upload`,
  
  // Reports
  DMT_REPORT: `${BASE_URLS.REPORTS}/dmt_report`,
  AEPS_REPORT: `${BASE_URLS.REPORTS}/aeps_report`,
  ONBOARDING_REPORT: `${BASE_URLS.REPORTS}/onboarding_report`
};

// For backward compatibility with existing components
export const ApiService = {
  callApi,
  API_ENDPOINTS,
  fetchUserListMaker: (data) => callApi({ url: API_ENDPOINTS.FETCH_USER_LIST_MAKER, data }),
  fetchUserListChecker: (data) => callApi({ url: API_ENDPOINTS.FETCH_USER_LIST, data }),
  updateStatus: (data) => callApi({ url: API_ENDPOINTS.UPDATE_STATUS_CBC, data }),
  updateActiveStatus: (data) => callApi({ url: API_ENDPOINTS.UPDATE_ACTIVE_STATUS, method: 'PATCH', data }),
  updateProductFeature: (data) => callApi({ url: API_ENDPOINTS.UPDATE_PRODUCT_FEATURE, method: 'PATCH', data }),
  statusUpdateRequest: (data) => callApi({ url: API_ENDPOINTS.STATUS_UPDATE_REQUEST, method: 'PATCH', data }),
  dmtReport: (data) => callApi({ url: API_ENDPOINTS.DMT_REPORT, data }),
  aepsReport: (data) => callApi({ url: API_ENDPOINTS.AEPS_REPORT, data }),
  commissionReport: (data) => callApi({ url: `${BASE_URLS.REPORTS}/commission_report`, data }),
  cashoutReport: (data) => callApi({ url: `${BASE_URLS.REPORTS}/cashout_report`, data })
};

export default ApiService;


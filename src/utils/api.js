import axios from 'axios';
import CryptoJS from 'crypto-js';

const SECRET_KEY = 'a6T8tOCYiSzDTrcqPvCbJfy0wSQOVcfaevH0gtwCtoU=';
const PASS_KEY = 'QC62FQKXT2DQTO43LMWH5A44UKVPQ7LK5Y6HVHRQ3XTIKLDTB6HA';

// AES Encryption
export const encrypt = (text) => {
  const key = CryptoJS.enc.Utf8.parse(SECRET_KEY);
  const encrypted = CryptoJS.AES.encrypt(text, key, {
    mode: CryptoJS.mode.ECB,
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
  FEATURE: 'https://isunewinternal.iserveu.online/NSDL',
  PINCODE: 'https://services-v2.iserveu.online/isu',
  UPLOAD: 'https://api-preprod.txninfra.com/storage/isu/bucket/api/v1/isu-internal/nsdlab_user-onboarding_stag',
  AUTH: 'https://services-encr.iserveu.online/dev/nsdlab-internal',
  USER_MGMT: 'https://services.iserveu.online/dev/nsdlab-internal/user-mgmt',
  REPORTS: 'https://services-v2.iserveu.online/nsdlab/report',
  CAMUNDA: 'https://apidev-sdk.iserveu.online/NSDLAB/camunda'
};

const apiClient = axios.create({
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'User-Agent': 'Web',
    'Pass_key': PASS_KEY
  }
});

export const callApi = async ({ url, method = 'POST', data, isEncrypted = true, headers = {} }) => {
  try {
    let requestBody = data;
    const token = localStorage.getItem('authToken');
    
    if (isEncrypted && data && typeof data !== 'string') {
      const encryptedData = encrypt(JSON.stringify(data));
      requestBody = { RequestData: encryptedData };
    }

    const response = await apiClient({
      url,
      method,
      data: requestBody,
      headers: {
        'Authorization': token ? `Bearer ${token}` : 'Basic bnNkbGFiLWludGVybmFsLWNsaWVudDpuc2RsYWItaW50ZXJuYWwtcGFzc3dvcmQ=',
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
    console.error(`API Error [${url}]:`, error);
    throw error;
  }
};

export const API_ENDPOINTS = {
  // Authentication (Auth Base URL)
  LOGIN: `${BASE_URLS.AUTH}/user-authorization/user/login`,
  LOGOUT: `${BASE_URLS.AUTH}/user-authorization/logout`,
  
  // User Management
  DASHBOARD: `${BASE_URLS.AUTH}/user-mgmt/user/dashboard`, // As per 3.2
  FORGOT_PASSWORD_OTP: `${BASE_URLS.AUTH}/utility/send-forgot-password-otp`,
  VERIFY_OTP: `${BASE_URLS.AUTH}/verify-otp-send-temporary-password`,
  FIRST_LOGIN_OTP: `${BASE_URLS.AUTH}/send-first-login-otp`,
  CHANGE_PASSWORD_FIRST: `${BASE_URLS.AUTH}/change-password-on-first-login-with-otp`,

  // Core User Onboarding
  FetchUserList: `${BASE_URLS.CHECKER}/user_onboarding_report/fetch-user-list`,
  FetchUserDetail: `${BASE_URLS.CHECKER}/user_onboarding_report/fetch-user-details`,
  updateStatusCBC: `${BASE_URLS.CHECKER}/user_onboarding_report/cbc-status-update`,
  cbcOnboard: `${BASE_URLS.MAKER}/user-onboarding/cbc-onboard`,

  // Reports
  DMT_REPORT: `${BASE_URLS.REPORTS}/dmt_report`,
  AEPS_REPORT: `${BASE_URLS.REPORTS}/aeps_report`,
  COMMISSION_REPORT: `${BASE_URLS.REPORTS}/commission_report`,
  CASHOUT_REPORT: `${BASE_URLS.REPORTS}/cashout_report`,
  WALLET_REPORT: `${BASE_URLS.REPORTS}/wallet_report`,
  ACCOUNT_OPENING_REPORT: `${BASE_URLS.REPORTS}/account_opening_report`,
  ONBOARDING_REPORT: `${BASE_URLS.REPORTS}/onboarding_report`,
  DOWNLOAD_CUSTOM_REPORT: `${BASE_URLS.REPORTS}/download_customreport`,

  // Camunda
  START_PROCESS: `${BASE_URLS.CAMUNDA}/startProcessInstance`,
  SEARCH_PROCESSES: `${BASE_URLS.CAMUNDA}/searchProcessInstances`,

  // Others
  displayAllFeatures: `${BASE_URLS.FEATURE}/internal_feature/display_all`,
  pdfFileUpload: `${BASE_URLS.UPLOAD}/upload`,
  getState: `${BASE_URLS.PINCODE}/pincode/getCityStateDistrictAndroid`
};

export const ApiService = {
  callApi,
  API_ENDPOINTS,

  // Authentication
  login: (data) => callApi({ url: API_ENDPOINTS.LOGIN, data }),
  logout: () => callApi({ url: API_ENDPOINTS.LOGOUT }),
  
  // User Mgmt & OTP
  getDashboardData: () => callApi({ url: API_ENDPOINTS.DASHBOARD, method: 'GET' }),
  sendForgotPasswordOtp: (userName) => callApi({ url: `${API_ENDPOINTS.FORGOT_PASSWORD_OTP}?userName=${userName}`, data: {} }),
  verifyOtp: (data) => callApi({ url: API_ENDPOINTS.VERIFY_OTP, data }),
  sendFirstLoginOtp: (data) => callApi({ url: API_ENDPOINTS.FIRST_LOGIN_OTP, data }),
  changePasswordOnFirstLogin: (data) => callApi({ url: API_ENDPOINTS.CHANGE_PASSWORD_FIRST, method: 'PUT', data }),

  // Direct Reports
  dmtReport: (data) => callApi({ url: API_ENDPOINTS.DMT_REPORT, data, isEncrypted: false }),
  aepsReport: (data) => callApi({ url: API_ENDPOINTS.AEPS_REPORT, data, isEncrypted: false }),
  commissionReport: (data) => callApi({ url: API_ENDPOINTS.COMMISSION_REPORT, data, isEncrypted: false }),
  cashoutReport: (data) => callApi({ url: API_ENDPOINTS.CASHOUT_REPORT, data, isEncrypted: false }),
  walletReport: (data) => callApi({ url: API_ENDPOINTS.WALLET_REPORT, data, isEncrypted: false }),
  accountOpeningReport: (data) => callApi({ url: API_ENDPOINTS.ACCOUNT_OPENING_REPORT, data, isEncrypted: false }),
  onboardingReport: (data) => callApi({ url: API_ENDPOINTS.ONBOARDING_REPORT, data, isEncrypted: false }),
  downloadCustomReport: (requestId) => callApi({ url: API_ENDPOINTS.DOWNLOAD_CUSTOM_REPORT, data: { requestid: requestId }, isEncrypted: false }),

  // Camunda Workflow
  startProcess: (data) => callApi({ url: API_ENDPOINTS.START_PROCESS, data }),
  searchProcesses: (data) => callApi({ url: API_ENDPOINTS.SEARCH_PROCESSES, data }),

  // User Management
  fetchUserList: (data) => callApi({ url: API_ENDPOINTS.FetchUserList, data }),
  cbcOnboard: (data) => callApi({ url: API_ENDPOINTS.cbcOnboard, data }),
  
  // Helpers
  getState: (pin) => callApi({ url: API_ENDPOINTS.getState, data: { pin }, isEncrypted: false }),
  uploadFile: (formData) => axios.post(API_ENDPOINTS.pdfFileUpload, formData, {
    headers: { 'Content-Type': 'multipart/form-data', 'Pass_key': PASS_KEY }
  })
};

export default ApiService;






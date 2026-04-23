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
  // Legacy / Additional
  AUTH: 'https://services-encr.iserveu.online/dev/nsdlab-internal',
  REPORTS: 'https://services-v2.iserveu.online/nsdlab/report'
};

const apiClient = axios.create({
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'User-Agent': 'Web',
    'Pass_key': PASS_KEY // Matched case from screenshot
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
  // Checker APIs (Base_Url)
  FetchUserList: `${BASE_URLS.CHECKER}/user_onboarding_report/fetch-user-list`,
  FetchUserDetail: `${BASE_URLS.CHECKER}/user_onboarding_report/fetch-user-details`,
  updateStatusCBC: `${BASE_URLS.CHECKER}/user_onboarding_report/cbc-status-update`,
  updateStatusCBCMaker: `${BASE_URLS.CHECKER}/user_onboarding_report/cbc-maker-status-update`,
  updateStatusAgent: `${BASE_URLS.CHECKER}/user_onboarding_report/agent-status-update`,
  UpdateActiveStatus: `${BASE_URLS.CHECKER}/user_onboarding_report/update-active-status`,
  UpdateProductFeature: `${BASE_URLS.CHECKER}/user_onboarding_report/update-product-features`,

  // Maker APIs (Base_Url_2)
  FetchUserListMaker: `${BASE_URLS.MAKER}/user_onboarding/fetch-user-list`,
  FetchUserDetailMaker: `${BASE_URLS.MAKER}/user_onboarding/fetch-user-details`,
  statusUpdateRequest: `${BASE_URLS.MAKER}/user_onboarding/change-active-status`,
  updateFeaturesRequest: `${BASE_URLS.MAKER}/user_onboarding/update-features-request`,
  cbcOnboard: `${BASE_URLS.MAKER}/user-onboarding/cbc-onboard`,
  fetchDetails: `${BASE_URLS.MAKER}/user-onboarding/black-list-db/fetch-details`,
  checkDuplicacy: `${BASE_URLS.MAKER}/user-onboarding/check-duplicacy`,

  // Direct / Others
  displayAllFeatures: `${BASE_URLS.FEATURE}/internal_feature/display_all`,
  pdfFileUpload: `${BASE_URLS.UPLOAD}/upload`,
  getState: `${BASE_URLS.PINCODE}/pincode/getCityStateDistrictAndroid`,

  // Legacy / Additional
  LOGIN: `${BASE_URLS.AUTH}/user-authorization/user/login`,
  DASHBOARD: `${BASE_URLS.AUTH}/user-mgmt/user/dashboard`,
  DMT_REPORT: `${BASE_URLS.REPORTS}/dmt_report`,
  AEPS_REPORT: `${BASE_URLS.REPORTS}/aeps_report`,
  COMMISSION_REPORT: `${BASE_URLS.REPORTS}/commission_report`,
  CASHOUT_REPORT: `${BASE_URLS.REPORTS}/cashout_report`
};

export const ApiService = {
  callApi,
  API_ENDPOINTS,

  // Checker
  fetchUserList: (data) => callApi({ url: API_ENDPOINTS.FetchUserList, data }),
  fetchUserDetail: (data) => callApi({ url: API_ENDPOINTS.FetchUserDetail, data }),
  updateStatusCBC: (data) => callApi({ url: API_ENDPOINTS.updateStatusCBC, data }),
  updateStatusCBCMaker: (data) => callApi({ url: API_ENDPOINTS.updateStatusCBCMaker, data }),
  updateStatusAgent: (data) => callApi({ url: API_ENDPOINTS.updateStatusAgent, data }),
  updateActiveStatus: (data) => callApi({ url: API_ENDPOINTS.UpdateActiveStatus, method: 'PATCH', data }),
  updateProductFeature: (data) => callApi({ url: API_ENDPOINTS.UpdateProductFeature, method: 'PATCH', data }),

  // Maker
  fetchUserListMaker: (data) => callApi({ url: API_ENDPOINTS.FetchUserListMaker, data }),
  fetchUserDetailMaker: (data) => callApi({ url: API_ENDPOINTS.FetchUserDetailMaker, data }),
  statusUpdateRequest: (data) => callApi({ url: API_ENDPOINTS.statusUpdateRequest, method: 'PATCH', data }),
  updateFeaturesRequest: (data) => callApi({ url: API_ENDPOINTS.updateFeaturesRequest, data }),
  cbcOnboard: (data) => callApi({ url: API_ENDPOINTS.cbcOnboard, data }),
  checkBlacklist: (data) => callApi({ url: API_ENDPOINTS.fetchDetails, data }),
  checkDuplicacy: (data) => callApi({ url: API_ENDPOINTS.checkDuplicacy, data }),

  // Direct
  displayAllFeatures: (userName) => callApi({ url: API_ENDPOINTS.displayAllFeatures, data: { userName } }),
  getState: (pin) => callApi({ url: API_ENDPOINTS.getState, data: { pin }, isEncrypted: false }),
  uploadFile: (formData) => axios.post(API_ENDPOINTS.pdfFileUpload, formData, {
    headers: { 'Content-Type': 'multipart/form-data', 'pass_key': PASS_KEY }
  }),

  // Legacy Reports
  dmtReport: (data) => callApi({ url: API_ENDPOINTS.DMT_REPORT, data }),
  aepsReport: (data) => callApi({ url: API_ENDPOINTS.AEPS_REPORT, data }),
  commissionReport: (data) => callApi({ url: API_ENDPOINTS.COMMISSION_REPORT, data }),
  cashoutReport: (data) => callApi({ url: API_ENDPOINTS.CASHOUT_REPORT, data })
};

export default ApiService;




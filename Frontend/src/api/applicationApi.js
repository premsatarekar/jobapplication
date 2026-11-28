import axiosInstance from './axiosInstance';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

const buildFormData = (data) => {
  const fd = new FormData();
  fd.append('fullName', data.fullName);
  fd.append('email', data.email);
  fd.append('phone', data.phone);
  fd.append('experience', data.experience);
  fd.append('noticePeriod', data.noticePeriod);
  fd.append('coverLetter', data.coverLetter || '');
  fd.append('resume', data.resume[0]); // File object
  return fd;
};

const mockSubmit = async (data) => {
  await new Promise((r) => setTimeout(r, 1200));
  if (data.email === 'dup@test.com') {
    throw {
      status: 409,
      message: 'Is email se already apply ho chuka hai',
      fieldErrors: [
        { field: 'email', message: 'Ye email already registered hai' },
      ],
    };
  }
  if (data.email === 'fail@test.com') {
    throw {
      status: 500,
      message: 'Server error, thodi der baad try karo',
      fieldErrors: [],
    };
  }
  return { message: 'Application submit ho gayi!' };
};

// Public: form submit
export const submitApplication = async (data) => {
  if (USE_MOCK) return mockSubmit(data);
  const res = await axiosInstance.post('/applications', buildFormData(data));
  return res.data;
};

// Admin: list (JSON)
export const getApplications = async () => {
  const res = await axiosInstance.get('/applications');
  return res.data;
};

// Admin: resume → BLOB
export const fetchResumeBlob = async (id) => {
  const res = await axiosInstance.get(`/applications/${id}/resume`, {
    responseType: 'blob', // ye na ho to PDF corrupt hogi
  });
  return res.data; // Blob
};

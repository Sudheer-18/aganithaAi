const DEFAULT_FRONTEND_URL = 'https://frontend-mu-eight-jcexxic1vh.vercel.app';

function getFrontendUrl() {
  return (process.env.FRONTEND_URL || DEFAULT_FRONTEND_URL).replace(/\/+$/, '');
}

module.exports = getFrontendUrl;

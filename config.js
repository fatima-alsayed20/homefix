// الإعدادات في مكان واحد
// على الاستضافة: PORT و ADMIN_PASSWORD بيتحطوا كـ Environment Variables (مش في الكود)
module.exports = {
  PORT: process.env.PORT || 3000,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || 'homefix123' // الباسورد الافتراضي للتجربة على جهازك بس
};

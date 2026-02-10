export const success = (res, data, status = 200) => {
  return res.status(status).json({
    is_success: true,
    official_email: process.env.OFFICIAL_EMAIL,
    data
  });
};

export const failure = (res, err, status = 400) => {
  return res.status(status).json({
    is_success: false,
    official_email: process.env.OFFICIAL_EMAIL,
    error: err.message
  });
};

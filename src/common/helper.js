export const getLatLong = (savedLocation = "") => {
  if (typeof savedLocation !== "string") {
    return { lat: null, lng: null };
  }

  const [latStr, longStr] = savedLocation.split(",");

  const lat = Number.parseFloat(latStr);
  const long = Number.parseFloat(longStr);

  if (Number.isNaN(lat) || Number.isNaN(long)) {
    return { lat: null, lng: null };
  }

  return { lat, long };
};

export const buildHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

export const sendValidationError = (res, error) => {
  const combinedErrors = error.details.map((detail) => detail.message).join("; ");
  return res.status(400).send({ message: combinedErrors });
};

export const BID_STATUS = Object.freeze({
  ACCEPT: "accept",
  REJECTED: "rejected",
  PENDING: "pending",
});

export const RADIUS_IN_METERS = (process.env.RADIUS_IN_KM || 5) * 1000;
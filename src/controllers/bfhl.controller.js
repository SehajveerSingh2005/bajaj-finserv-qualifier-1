import { validateBFHL } from "../validators/bfhl.validator.js";
import { handleBFHL } from "../services/math.service.js";
import { success, failure } from "../utils/response.util.js";

export const processBFHL = async (req, res) => {
  try {
    validateBFHL(req.body);
    const data = await handleBFHL(req.body);
    return success(res, data);
  } catch (err) {
    return failure(res, err);
  }
};

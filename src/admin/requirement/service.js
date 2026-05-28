import mongoose from "mongoose";
import Requirement from "./model.js";
import { buildHttpError, RADIUS_IN_METERS } from "../../common/helper.js";

export const createRequirement = async (req) => {
  try {
    const createdBy = req.user._id;
    const { property_name, lat, long } = req.body;

    if (!createdBy || !mongoose.Types.ObjectId.isValid(createdBy)) {
      throw buildHttpError("Authenticated user id not found.", 401);
    }

    const requirementData = {
      createdBy,
      property_name: property_name,
      lat: lat,
      long: long,
      location: {
        type: "Point",
        coordinates: [long, lat], // ← [lng, lat]
      },
    };
    const requirement = await Requirement.create(requirementData);
    return requirement;
  } catch (err) {
    throw err;
  }
};

export const updateRequirement = async (req) => {
  try {
    const requirement = await Requirement.updateOne(
      { _id: req.params.id },
      req.body,
    );
    return requirement;
  } catch (err) {
    throw err;
  }
};

export const deleteRequirement = async (req) => {
  try {
    const requirement = await Requirement.deleteOne({ _id: req.params.id });
    return requirement;
  } catch (err) {
    throw err;
  }
};

export const fetchRequirement = async (req) => {
  try {
    const requirement = await Requirement.find().select("property_name lat long -_id").lean();
    return requirement;
  } catch (err) {
    throw err;
  }
};

export const fetchRequirementByUserLatLong = async (lat, long, id = null) => {
  try {
    const query = {
      deleted: { $ne: true },
      location: {
        $nearSphere: {
          $geometry: {
            type: "Point",
            coordinates: [long, lat], // [lng, lat]
          },
          $maxDistance: RADIUS_IN_METERS,
        },
      },
    };

    if (id) {
      query._id = new mongoose.Types.ObjectId(id);
    }

    const requirements = await Requirement.find(query)
      .populate("createdBy", "name email")
      .select("_id property_name lat long createdBy")
      .lean();

    return requirements;
  } catch (err) {
    throw err;
  }
};

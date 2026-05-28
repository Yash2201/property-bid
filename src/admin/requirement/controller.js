import { createRequirement, fetchRequirement, updateRequirement, fetchRequirementByUserLatLong } from './service.js'
import { getLatLong } from '../../common/helper.js'

export const addRequirement = async(req, res, next) => {
    try {
        const Requirement = await createRequirement(req);
        res.status(201).send({message: "Requirement Created Successfully.", Requirement:Requirement});
    } catch (err) {
        next(err);
    }
}

export const editRequirement = async(req, res, next) => {
    try {
        const Requirement = await updateRequirement(req);
        res.status(200).send({message: "Requirement Updated Successfully.", Requirement:Requirement});
    } catch (err) {
        next(err);
    }
}

export const getRequirement = async(req, res, next) => {
    try {
        const Requirement = await fetchRequirement(req);
        res.status(200).send({message: "Requirements Fetched Successfully.", Requirement:Requirement});
    } catch (err) {
        next(err);
    }
}

export const getRequirementByUserLocation = async (req, res) => {
  try {
    const {lat, long} = getLatLong(req.user.savedLocations);
    const requirement = await fetchRequirementByUserLatLong(lat, long);
    res.status(200).send({ success: true, data: requirement });
  } catch (err) {
    throw err;
  }
};
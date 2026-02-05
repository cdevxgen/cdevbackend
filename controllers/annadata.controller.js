import { Annadata } from "../models/annadata.model.js";

// ✅ Create Request (Public)
export const createAnnadata = async (req, res) => {
  try {
    const { name, phone, location, message, photoUrl, requestType, language } =
      req.body;

    if (!name || !phone || !location || !message) {
      return res.status(400).json({ message: "All required fields missing" });
    }

    const newRequest = new Annadata({
      name,
      phone,
      location,
      message,
      photoUrl,
      requestType,
      language,
    });

    await newRequest.save();

    res.status(201).json({
      message: "Request submitted successfully",
      data: newRequest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get All Requests (Admin)
export const getAllAnnadata = async (req, res) => {
  try {
    const { status, requestType, language } = req.query;

    let filter = {};

    if (status) filter.status = status;
    if (requestType) filter.requestType = requestType;
    if (language) filter.language = language;

    const requests = await Annadata.find(filter).sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Single Request
export const getAnnadataById = async (req, res) => {
  try {
    const request = await Annadata.findById(req.params.id);

    if (!request) return res.status(404).json({ message: "Request not found" });

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update Request Status (Admin)
export const updateAnnadataStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const request = await Annadata.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!request) return res.status(404).json({ message: "Request not found" });

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete Request
export const deleteAnnadata = async (req, res) => {
  try {
    const request = await Annadata.findByIdAndDelete(req.params.id);

    if (!request) return res.status(404).json({ message: "Request not found" });

    res.json({ message: "Request deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

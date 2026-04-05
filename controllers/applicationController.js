import Application from "../models/Application.js";

// CREATE
export const createApplication = async (req, res) => {
  try {
  const { company, role, jobLink, notes } = req.body;
let { status } = req.body;

// Trim and normalize
status = status?.trim();

// Default fallback
if (!["Applied", "Interview", "Rejected"].includes(status)) {
  status = "Applied";
}

    const resume = req.file ? req.file.path : "";

    const application = new Application({
      company,
      role,
      status,
       jobLink,
  notes,
      resume,
    });

    await application.save();

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL + SEARCH
export const getApplications = async (req, res) => {
  try {
    const { search, status } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { company: { $regex: search, $options: "i" } },
        { role: { $regex: search, $options: "i" } },
      ];
    }

    if (status) {
      query.status = status;
    }

    const applications = await Application.find(query).sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
// export const updateApplication = async (req, res) => {
//   try {
//    const updated = await Application.findByIdAndUpdate(
//   req.params.id,
//   req.body,
//   { returnDocument: "after" }
// );

//     res.json(updated);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
export const updateApplication = async (req, res) => {
  try {
    console.log("ID:", req.params.id);
    console.log("BODY:", req.body);

    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after", runValidators: true }
    );

    console.log("UPDATED:", updated);

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
export const deleteApplication = async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
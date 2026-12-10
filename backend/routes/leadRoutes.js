const express = require("express");
const router = express.Router();
const Lead = require("../models/Lead");

const isValidId = (id) => {
    return /^[0-9a-fA-F]{24}$/.test(id);
};

// GET all leads
router.get("/", async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });
        res.json(leads);
    } catch (error) {
    res.status(500).json({
        message: "Failed to retrieve leads. Please try again."
    });
}
});

// GET a single lead
router.get("/:id", async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ message: "Invalid lead ID" });
        }

        const lead = await Lead.findById(req.params.id);

        if (!lead) {
            return res.status(404).json({ message: "Lead not found" });
        }

        res.json(lead);
    } catch (error) {
    res.status(500).json({
        message: "Failed to retrieve lead. Please try again."
    });
}
});

// ADD a new lead
router.post("/", async (req, res) => {
    try {
        const lead = new Lead(req.body);
        const savedLead = await lead.save();
        res.status(201).json(savedLead);
    } catch (error) {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: "Please provide valid lead information."
        });
    }

    res.status(500).json({
        message: "Failed to add lead. Please try again."
    });
}
});

// UPDATE a lead
router.put("/:id", async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: "Invalid lead ID" });
    }

    try {
        
        const updatedLead = await Lead.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedLead) {
            return res.status(404).json({ message: "Lead not found" });
        }

        res.json(updatedLead);
   } catch (error) {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: "Please provide valid lead information."
        });
    }

    res.status(500).json({
        message: "Failed to update lead. Please try again."
    });
}

});

// DELETE a lead
router.delete("/:id", async (req, res) => {
    if (!isValidId(req.params.id)) {
        return res.status(400).json({ message: "Invalid lead ID" });
    }

    try {
        const deletedLead = await Lead.findByIdAndDelete(req.params.id);

        if (!deletedLead) {
            return res.status(404).json({ message: "Lead not found" });
        }

        res.json({ message: "Lead deleted successfully" });
    } catch (error) {
    res.status(500).json({
        message: "Failed to delete lead. Please try again."
    });
}
});

module.exports = router;